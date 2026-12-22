/* ÓRBITA · tela de Solicitação (o e-mail recebido), resposta rústica (versão 2), confirmação de entrega (versão 3)
   e encerramento da demanda (versão 4: faixa "Demanda encerrada." e botão "Encerrar solicitação" com justificativa).
   Lê as solicitações pelo leitor (Apps Script) ou, sem endereço em config.js, usa exemplos fictícios.
   A resposta não é enviada pelo Órbita: abre a tela de escrever do Gmail já preenchida, e a pessoa envia por lá.
   Avisos E01, E02 e E04 (tela, 08/12/2026) seguem o padrão do E03: frase principal + linha de detalhe.
   RN-22 (09/12/2026): uma resposta aberta por vez; a demanda continua aceitando respostas em sequência (RN-09).
   Versão 7 (17/12/2026): linha de registro no cartão, "COM261211 │ 16/12 21:39" (RF-22).
   Versão 8 (17/12/2026): LISTA de solicitações na mesma tela (RN-25, RF-23 a RF-25). Mostra todas as que o leitor devolve,
   da mais recente para a mais antiga, de 10 em 10 ("Mostrar mais"); o olho do item abre os detalhes numa janela sobre a lista, com os botões.
   Versão 9 (22/12/2026): bloco "Atualização automática das solicitações" acima da lista (RF-27); a tela aberta se atualiza sozinha (RF-28).
   A tela não grava nada: quem grava o registro é o leitor. Todo texto de e-mail entra na página como TEXTO, nunca como HTML. */
'use strict';

// Modo de exemplo (sem leitor): 12 solicitações fictícias, da mais recente para a mais antiga, para mostrar a lista
// e o "Mostrar mais" (v8). A primeira é a solicitação de exemplo das versões anteriores.
const EXEMPLO = { leitura_automatica_em: '2026-10-28T09:30:00-03:00', itens: [{
  id: 'exemplo', registro: 'COM261012', entrega: null, entrega_em: null, cau: ['12345'], cau_em: '2026-10-28T10:02:00-03:00',
  estado: 'aberta', encerrada_em: null, encerrada_por: null, justificativa: null,
  assunto: 'Pedido de reunião de alinhamento — material de divulgação',
  de_nome: 'Solicitante Exemplo', de_email: 'solicitante@example.com',
  para: 'Equipe de atendimento <atendimento@example.com>',
  data: '2026-10-28T09:18:00-03:00',
  corpo: 'Olá, equipe.\n\nGostaria de marcar uma reunião de alinhamento para preparar o material de divulgação do próximo evento.\n\nPrecisamos da diagramação do documento e das peças para as redes. A publicação deve sair cerca de uma semana antes do evento.\n\nAgradeço o apoio.\nSolicitante Exemplo'
}] };
// Demais exemplos: [assunto, situação]. Situação: recebida, sem (aguardando), sim (confirmada), nao (contestada),
// equipe (encerrada pela equipe), encerrada (encerrada pelo Sim), semcau (sem número de CAU), semregistro.
[['Reunião de alinhamento do relatório anual', 'sem'], ['Alinhamento das peças da campanha interna', 'sim'],
  ['Reunião para revisar o boletim mensal', 'nao'], ['Alinhamento do calendário de publicações', 'equipe'],
  ['Reunião sobre a identidade visual do evento', 'encerrada'], ['Alinhamento do texto do site', 'semcau'],
  ['Reunião para definir a pauta do informativo', 'semregistro'], ['Alinhamento das fotos da cobertura', 'recebida'],
  ['Reunião de alinhamento do vídeo institucional', 'sim'], ['Alinhamento do convite da cerimônia', 'recebida'],
  ['Reunião para revisar a apresentação da diretoria', 'equipe']
].forEach(([assunto, situacao], i) => {
  const n = i + 1;
  const data = new Date(Date.parse('2026-10-28T09:18:00-03:00') - n * 5 * 3600 * 1000).toISOString();
  const depois = (horas) => new Date(Date.parse(data) + horas * 3600 * 1000).toISOString();
  EXEMPLO.itens.push(Object.assign({
    id: 'exemplo-' + n, registro: 'COM2610' + (12 - n), entrega: null, entrega_em: null,
    cau: [String(20000 + n * 1111)], estado: 'aberta', encerrada_em: null, encerrada_por: null, justificativa: null,
    assunto, de_nome: 'Solicitante ' + n, de_email: 'solicitante' + n + '@example.com',
    para: 'Equipe de atendimento <atendimento@example.com>', data,
    corpo: 'Olá, equipe.\n\nTexto fictício da solicitação "' + assunto + '", para o modo de exemplo da lista.\n\nSolicitante ' + n
  }, {
    sem: { resposta_enviada_em: depois(2) },
    sim: { resposta_enviada_em: depois(2), entrega: 'sim', entrega_em: depois(3) },
    nao: { resposta_enviada_em: depois(2), entrega: 'nao', entrega_em: depois(3) },
    equipe: { estado: 'encerrada', encerrada_em: depois(4), encerrada_por: 'equipe', justificativa: 'Demanda atendida em reunião presencial.' },
    encerrada: { resposta_enviada_em: depois(2), entrega: 'sim', entrega_em: depois(3), estado: 'encerrada', encerrada_em: depois(3), encerrada_por: 'solicitante' },
    semcau: { cau: [] },
    semregistro: { registro: null }
  }[situacao] || {}));
});
// Modo de exemplo: solicitacao.html?exemplo=validada mostra a faixa "Entrega confirmada" na primeira (só para ver o visual; com leitor, não vale).
if (new URLSearchParams(location.search).get('exemplo') === 'validada') {
  Object.assign(EXEMPLO.itens[0], { entrega: 'sim', entrega_em: '2026-10-29T14:30:00-03:00', resposta_enviada_em: '2026-10-28T11:00:00-03:00' });
}

// v8 (RN-25): quantidade de solicitações exibidas de cada vez na lista (limite configurável; no protótipo, 10).
const TAMANHO_PAGINA = 10;

// E01: tempo máximo de espera pelo leitor (limite configurável; no protótipo, 60 s desde a v9: leituras reais de até 31 s).
const LIMITE_LEITOR_MS = 60000;

let contadorChamadas = 0;

// JSONP: o leitor devolve "função(dados)"; funciona também com a página aberta por duplo clique.
// Versão 4: parametros (opcional) vai na chamada; ex.: { acao: 'encerrar', id, justificativa }.
function carregarEmails(parametros) {
  const url = (window.ORBITA_CONFIG || {}).leitorUrl;
  if (!url) return Promise.resolve(parametros ? encerrarExemplo(parametros) : EXEMPLO);
  return new Promise((ok, erro) => {
    const nome = 'orbita_cb_' + Date.now() + '_' + (contadorChamadas += 1);   // v9: duas chamadas podem sair no mesmo instante
    const s = document.createElement('script');
    const fim = () => { clearTimeout(t); delete window[nome]; s.remove(); };
    const t = setTimeout(() => { fim(); erro(Object.assign(new Error('O leitor não respondeu em 60 segundos.'), { codigo: 'E01' })); }, LIMITE_LEITOR_MS);
    window[nome] = (dados) => { fim(); ok(dados); };
    s.onerror = () => { fim(); erro(Object.assign(new Error('A atualização falhou: o leitor não pôde ser acessado.'), { detalhe: 'Causa comum: limite diário do serviço de e-mail. Tente de novo mais tarde.' })); };
    const extra = Object.entries(parametros || {}).map(([n, v]) => '&' + n + '=' + encodeURIComponent(v)).join('');
    s.src = url + (url.includes('?') ? '&' : '?') + 'callback=' + nome + extra;
    document.head.appendChild(s);
  });
}

function criarElemento(tag, atributos, ...filhos) {
  const elemento = document.createElement(tag);
  for (const [nome, valor] of Object.entries(atributos || {})) elemento.setAttribute(nome, valor);
  for (const filho of filhos) elemento.append(filho);   // texto vira nó de texto, nunca HTML
  return elemento;
}

const formatarData = (iso) => new Date(iso).toLocaleString('pt-BR', { dateStyle: 'medium', timeStyle: 'short' });
const pegarIniciais = (nome) => (nome || '?').split(/\s+/).slice(0, 2).map((p) => p[0]).join('').toUpperCase();

const raiz = document.getElementById('conteudo');
const botaoBuscar = document.getElementById('buscar');
const textoBuscar = botaoBuscar.querySelector('.botao__texto');
const TEXTO_BUSCAR = textoBuscar.textContent;

function mostrarVazio() {
  raiz.append(criarElemento('div', { class: 'vazio' },
    criarElemento('p', { class: 'aviso__principal' }, 'Nenhuma solicitação encontrada.'),
    criarElemento('p', { class: 'aviso__detalhe' }, 'Nenhum e-mail da caixa tem palavra-chave cadastrada.')));
}

// v8: o destino é o conteúdo da janela de detalhes.
// [U] 20/12: o número de registro e a data saem do cartão e vão para o cabeçalho da janela (montarRegistro, em abrirItem).
// comFaixa = false quando o aviso da faixa foi dispensado nesta abertura da janela.
function mostrarSolicitacao(m, destino, comFaixa = true) {
  destino.append(comFaixa ? montarEntrega(m) : '', criarElemento('article', { class: 'cartao solicitacao' },
    montarVinculos(m),   // v5 [U]: número da CAU no topo do cartão, antes do rótulo
    // [U] 20/12 (5): rótulo "Assunto" (diz a função do título logo abaixo; "Solicitação" repetia a janela e parecia solto), com ícone de linhas de texto.
    comIcone('p', { class: 'solicitacao__rotulo' }, ICONES_LINHA.assunto, 'Assunto'),
    criarElemento('h2', { class: 'solicitacao__titulo' }, m.assunto || '(sem assunto)'),
    criarElemento('div', { class: 'solicitacao__remetente' },
      criarElemento('span', { class: 'solicitacao__avatar', 'aria-hidden': 'true' }, pegarIniciais(m.de_nome)),
      criarElemento('div', {},
        criarElemento('strong', {}, m.de_nome || m.de_email),
        criarElemento('div', { class: 'solicitacao__meta' }, m.de_email + ' · ' + formatarData(m.data)))),
    comIcone('div', { class: 'solicitacao__meta solicitacao__para' }, ICONES_LINHA.envio, 'Para: ' + m.para),
    criarElemento('div', { class: 'solicitacao__corpo' }, m.corpo)));
}

/* ---------- Vínculos com outros ambientes (versão 5: RF-20; versão 6: RF-21) ---------- */
// Uma etiqueta por ambiente ligado à demanda. v5: CAU. Próximo ambiente entra como mais uma etiqueta.
// Os números vêm do leitor (campo interno e temporário "cau", lista em ordem de chegada); a tela só mostra o texto.
// v6: várias CAUs na mesma etiqueta, separadas por vírgula ("CAU: 12345, 67890").
function numerosCau(m) {
  if (Array.isArray(m.cau)) return m.cau;
  return m.cau ? [m.cau] : [];   // leitor v5 ainda implantado: um número só
}

function montarVinculos(m) {
  const numeros = numerosCau(m);
  const temCau = numeros.length > 0;
  // [U] 20/12: mesmo ícone da linha CAU da lista: etiqueta; sem número = círculo com ! (discreto).
  return criarElemento('div', { class: 'solicitacao__vinculos' },
    comIcone('span', { class: 'vinculo' + (temCau ? '' : ' vinculo--pendente') },
      temCau ? ICONES_LINHA.etiqueta : ICONES_LINHA.aviso,
      temCau ? 'CAU: ' + numeros.join(', ') : 'CAU: número não recebido'));
}

/* ---------- Registro (versão 7: RF-22) ---------- */
// Recebimento [U] 17/12/2026: sempre data e hora, dd/mm hh:mm (ex.: 16/12 21:39).
const formatarRecebimento = (iso) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(',', '');

// [U] 17/12/2026: só o número (sem a palavra "Registro": o prefixo COM já o identifica) e, depois de um filete, o recebimento.
// Leitor sem registro (v6 ainda implantado, ou trava ocupada): "Registro não gerado" no lugar do número.
// [U] 20/12: no cabeçalho da janela, em tamanho grande, na linha do botão Fechar (id janela-registro: nome da janela, com o assunto).
// [U] 20/12 (3): o número no título da janela fica sem ícone (o ícone do COM continua nos itens da lista); a data mantém o calendário.
function montarRegistro(m) {
  return criarElemento('p', { class: 'janela__registro registro', id: 'janela-registro' },
    criarElemento('span', { class: 'registro__numero' + (m.registro ? '' : ' registro__numero--pendente') },
      criarElemento('span', {}, m.registro || 'Registro não gerado')),
    montarDatas(m));
}

// [U] 20/12 (4): abertura e encerramento, com rótulo e ícone próprios, para não serem confundidas:
// "Aberta 16/12 21:39" (calendário) e, só na demanda encerrada, "Encerrada 18/12 10:05" (círculo com check, o do botão Encerrar).
// [U] 20/12 (5): as duas na MESMA linha, com a linha de tempo entre elas; em largura estreita, quebram.
// Encerrada = valor interno e temporário encerrada_em que o leitor já calcula (nada gravado; sem campo novo). Sem valor, sem a linha.
// Nome acessível e dica do mouse com o ano: "Aberta em 16/12/2026 21:39".
const dataCompleta = (iso) => new Date(iso).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).replace(',', '');
function linhaData(classe, icone, rotulo, iso) {
  const completa = rotulo + ' em ' + dataCompleta(iso);
  return comIcone('time', { class: 'registro__data ' + classe, datetime: iso, title: completa, 'aria-label': completa },
    icone, rotulo + ' ' + formatarRecebimento(iso));
}
function montarDatas(m) {
  const datas = criarElemento('span', { class: 'registro__datas' },
    linhaData('registro__recebida', ICONES_LINHA.calendario, 'Aberta', m.data));
  if (estaEncerrada(m) && m.encerrada_em) {
    datas.append(criarElemento('span', { class: 'registro__linha-tempo', 'aria-hidden': 'true' }),
      linhaData('registro__encerrada', ICONES_ESTADO.encerrada, 'Encerrada', m.encerrada_em));
    observarQuebraDatas(datas);
  }
  return datas;
}
// [U] 20/12 (6): linha de tempo decorativa entre Aberta e Encerrada (traço com uma bolinha em cada ponta), só com as duas datas.
// Se a largura estreita quebrar as datas em duas linhas, o traço some (classe registro__datas--quebrada): ligaria nada a nada.
const observadorDatas = 'ResizeObserver' in window ? new ResizeObserver((entradas) => {
  for (const { target } of entradas) {
    const [aberta, , encerrada] = target.children;
    if (aberta && encerrada) target.classList.toggle('registro__datas--quebrada', encerrada.offsetTop > aberta.offsetTop + 2);
  }
}) : null;
function observarQuebraDatas(datas) { if (observadorDatas) observadorDatas.observe(datas); }

/* ---------- Confirmação de entrega (versão 3: RF-12 a RF-14, RN-10 a RN-12) ---------- */

// Ícones da faixa: uma FORMA própria para cada mensagem [U] 06/12/2026, no traço fino dos botões.
// recebida = bandeja de entrada · sem (aguardando) = ampulheta · sim (confirmada) = pessoa com check [U] 20/12/2026
// nao (contestada) = triângulo de alerta · encerrada = círculo com check, "resolvida" (o mesmo do botão Encerrar) [U] 20/12/2026.
const ICONES_ENTREGA = {
  recebida: '<svg class="entrega__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13.5 5.6 6a1.5 1.5 0 0 1 1.4-1h10a1.5 1.5 0 0 1 1.4 1L21 13.5V18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z"></path><path d="M3 13.5h5l1.5 2.5h5l1.5-2.5h5"></path></svg>',
  sem: '<svg class="entrega__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12M6 21h12"></path><path d="M7 3v3.5a5 5 0 0 0 2.2 4.1L12 12l2.8-1.4A5 5 0 0 0 17 6.5V3"></path><path d="M7 21v-3.5a5 5 0 0 1 2.2-4.1L12 12l2.8 1.4a5 5 0 0 1 2.2 4.1V21"></path></svg>',
  sim: '<svg class="entrega__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7.5" r="3.5"></circle><path d="M3 20v-.5a6 6 0 0 1 8.6-5.4"></path><circle cx="17" cy="16.5" r="4.5"></circle><path d="m15 16.6 1.4 1.4 2.6-2.7"></path></svg>',
  nao: '<svg class="entrega__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 21.5 20h-19z"></path><path d="M12 10v4.5"></path><path d="M12 17.3v.1"></path></svg>',
  encerrada: '<svg class="entrega__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="m8 12.5 2.8 2.8L16.5 9.5"></path></svg>'
};

// RF-14: situação da entrega, dita pelo solicitante, numa faixa acima do cartão. Ícone + linha principal + linha pequena.
const SITUACOES_ENTREGA = {
  // v4 [U]: mensagens diretas, que dizem o que aconteceu e o que vem a seguir.
  recebida: { principal: 'Solicitação recebida. Resposta pendente.', detalhe: (data, m) => 'Recebida em ' + formatarData(m.data) + '. Sem resposta da equipe de atendimento.' },   // [U] 17/12: papel explícito, linguagem de sistema
  sem: { principal: 'Aguardando a confirmação do solicitante.', detalhe: (data, m) => 'Resposta enviada pela equipe de atendimento em ' + formatarData(m.resposta_enviada_em) + '. Confirmação do solicitante pendente.' },
  sim: { principal: 'Entrega confirmada pelo solicitante.', detalhe: (data) => 'Confirmada pelo solicitante em ' + data + '.',
    pendencia: 'Encerramento pendente.' },   // [U] 16/12/2026: segundo alerta, dentro da faixa (o encerramento roda à mão)
  nao: { principal: 'O solicitante contestou a entrega.', detalhe: (data) => 'Contestada pelo solicitante em ' + data + '.' },
  // Versão 4 (RF-18): encerrada vale acima de tudo. Verde suave, um tom acima da confirmada [U] 22/12/2026.
  encerrada: { principal: 'Demanda encerrada.', detalhe: (data, m) => m.encerrada_por === 'equipe'
    ? 'Encerrada pela equipe de atendimento em ' + data + '. Justificativa: ' + (m.justificativa || '')
    : 'Encerrada em ' + data + '. Entrega confirmada pelo solicitante.' }
};

const estaEncerrada = (m) => m.estado === 'encerrada';

// Situação da demanda: a mesma chave decide a faixa do detalhe e o estado do item da lista (v8).
const chaveSituacao = (m) => estaEncerrada(m) ? 'encerrada'
  : (m.entrega === 'sim' || m.entrega === 'nao') ? m.entrega
  : m.resposta_enviada_em ? 'sem' : 'recebida';

function montarEntrega(m) {
  const chave = chaveSituacao(m);
  const situacao = SITUACOES_ENTREGA[chave];
  const quando = estaEncerrada(m) ? m.encerrada_em : m.entrega_em;
  const faixa = criarElemento('div', { class: 'entrega entrega--' + chave });
  faixa.innerHTML = ICONES_ENTREGA[chave];   // só o ícone fixo; o texto entra como texto
  faixa.append(criarElemento('div', { class: 'entrega__texto' },
    criarElemento('p', { class: 'entrega__principal' }, situacao.principal),
    criarElemento('p', { class: 'entrega__detalhe' }, situacao.detalhe(quando ? formatarData(quando) : '', m)),
    situacao.pendencia ? montarPendencia(situacao.pendencia) : ''));
  // [U] 20/12: X pequeno dispensa o aviso só na tela, até reabrir a janela. Nada é gravado; o estado da demanda não muda.
  const dispensar = criarElemento('button', { class: 'entrega__dispensar', type: 'button', 'aria-label': 'Dispensar aviso' });
  dispensar.innerHTML = ICONE_DISPENSAR;   // só o ícone fixo
  dispensar.addEventListener('click', () => dispensarFaixa(faixa, m));
  faixa.append(dispensar);
  return faixa;
}

const ICONE_DISPENSAR = '<svg class="entrega__dispensar-icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"></path></svg>';

// Some com a mesma transição da janela (200 ms). Fica dispensada enquanto a janela estiver aberta,
// salvo se a situação mudar (novo aviso). O foco vai para o botão Fechar da janela.
function dispensarFaixa(faixa, m) {
  lista.faixaDispensada = m.id + '|' + chaveSituacao(m);
  const fecharJanela = janela && janela.dialogo.querySelector('.janela__fechar');
  if (fecharJanela) fecharJanela.focus();
  if (reduzirMovimento()) { faixa.remove(); return; }
  faixa.classList.add('entrega--saindo');
  setTimeout(() => faixa.remove(), TEMPO_FECHAR_MS);
}

// Alerta dentro da faixa [U] 16/12/2026: caixa âmbar com ícone de relógio (pendente) + texto.
function montarPendencia(texto) {
  const alerta = criarElemento('p', { class: 'entrega__pendencia' });
  alerta.innerHTML = '<svg class="entrega__pendencia-icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>';   // só o ícone fixo
  alerta.append(texto);
  return alerta;
}

// Endereço que recebe a confirmação: contaResposta (config.js); vazio = primeiro endereço do campo "Para" da solicitação.
function montarEnderecoCaixa(m) {
  const conta = ((window.ORBITA_CONFIG || {}).contaResposta || '').trim();
  if (conta) return conta;
  const achado = /[^\s<>,;"]+@[^\s<>,;"]+/.exec(m.para || '');
  return achado ? achado[0] : '';
}

// RN-12: assunto exato da confirmação. Ex.: "Confirmação de entrega: Sim · Ref. 18c2f3a4b5d6e7f8 · Pedido de reunião"
function montarAssuntoConfirmacao(m, resposta) {
  return ('Confirmação de entrega: ' + resposta + ' · Ref. ' + m.id + ' · ' + (m.assunto || '')).trim();
}

// Link que abre, no e-mail do solicitante, uma mensagem já pronta para a caixa (RF-12).
function montarLinkConfirmacao(m, resposta) {
  const corpo = (resposta === 'Sim' ? 'Sim, a minha demanda foi entregue.' : 'Não, a minha demanda não foi entregue.') +
    '\n\nEnvie este e-mail sem mudar o assunto.';
  return montarEnderecoGmail([
    ['view', 'cm'], ['fs', '1'],
    ['to', montarEnderecoCaixa(m)], ['su', montarAssuntoConfirmacao(m, resposta)], ['body', corpo]
  ]);
}

// RN-12: o texto da resposta ganha, no fim, a pergunta e os dois links. Sem código ou sem endereço da caixa, não ganha.
// Versão 4 (RN-13): o solicitante também pode responder este e-mail escrevendo Sim ou Não; a linha
// "Código da demanda" liga essa resposta à solicitação.
function montarCorpoResposta(m, texto) {
  if (!m.id || !montarEnderecoCaixa(m)) return texto;
  return texto + '\n\n---\nSua demanda foi entregue? Responda este e-mail com Sim ou Não, ou use um dos links:\n' +
    'Sim: ' + montarLinkConfirmacao(m, 'Sim') + '\n' +
    'Não: ' + montarLinkConfirmacao(m, 'Não') + '\n\n' +
    'Código da demanda: ' + m.id;
}

/* ---------- Resposta rústica (versão 2: RF-09, RF-10, RN-07, RN-08) ---------- */

const ICONE_RESPONDER = '<svg class="botao__icone botao__icone--responder" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7 4 12l5 5"></path><path d="M4 12h10a6 6 0 0 1 6 6v1"></path></svg>';

// RN-08: assunto da resposta = "Re: " + assunto original; não repete o "Re:" se já houver. Sem assunto = "Re:".
function montarAssuntoResposta(assunto) {
  const original = (assunto || '').trim();
  return /^re:/i.test(original) ? original : ('Re: ' + original).trim();
}

// Endereço da tela de escrever do Gmail (view=cm), com cada valor codificado.
const montarEnderecoGmail = (partes) =>
  'https://mail.google.com/mail/?' + partes.map(([nome, valor]) => nome + '=' + encodeURIComponent(valor)).join('&');

// contaResposta (config.js) escolhe a conta do Gmail que abre; vazio = conta padrão do navegador.
// Versão 3: o corpo leva a pergunta de entrega com os links Sim e Não (RN-12).
function montarEnderecoResposta(m, texto) {
  const conta = ((window.ORBITA_CONFIG || {}).contaResposta || '').trim();
  const partes = [
    ['view', 'cm'], ['fs', '1'],
    ['to', m.de_email], ['su', montarAssuntoResposta(m.assunto)], ['body', montarCorpoResposta(m, texto)]
  ];
  if (conta) partes.push(['authuser', conta]);
  return montarEnderecoGmail(partes);
}

// Conferência da resposta: De (conta que responde, se configurada), Para e Assunto, um por linha, em fonte grande [U].
// Rótulo discreto à esquerda; De e Para em azul (destaque por cor, não só por peso).
function montarConferencia(m) {
  const conta = ((window.ORBITA_CONFIG || {}).contaResposta || '').trim();
  const campos = [['De', conta], ['Para', m.de_email], ['Assunto', montarAssuntoResposta(m.assunto)]].filter(([, valor]) => valor);
  const lista = criarElemento('dl', { class: 'resposta__conferencia' });
  campos.forEach(([rotulo, valor]) => {
    lista.append(criarElemento('dt', { class: 'resposta__conferencia-rotulo' }, rotulo),
      criarElemento('dd', { class: 'resposta__conferencia-valor' + (rotulo === 'Assunto' ? '' : ' resposta__conferencia-valor--destaque') }, valor));
  });
  return lista;
}

// Ícones dos botões dos formulários (v4), no mesmo traço fino dos outros: enviar (envelope), marcar (check), cancelar (x).
const ICONE_ENVIAR = '<svg class="botao__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path></svg>';
const ICONE_MARCAR = '<svg class="botao__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>';
const ICONE_CANCELAR = '<svg class="botao__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"></path></svg>';

// Limpar [U] 22/12/2026: borracha.
const ICONE_LIMPAR = '<svg class="botao__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M8 19.5 3.5 15a1.4 1.4 0 0 1 0-2l8.5-8.5a1.4 1.4 0 0 1 2 0l5.5 5.5a1.4 1.4 0 0 1 0 2L12 19.5z"></path><path d="m8 8.5 7.5 7.5"></path><path d="M8 19.5h12"></path></svg>';

// Botão com ícone fixo + texto (o texto entra como texto, nunca como HTML).
function criarBotao(classe, tipo, icone, texto) {
  const botao = criarElemento('button', { class: classe, type: tipo });
  botao.innerHTML = icone;
  botao.append(criarElemento('span', { class: 'botao__texto' }, texto));
  return botao;
}

// "Limpar" apaga o texto e mantém o formulário aberto ("Cancelar" apaga e fecha). Só aparece com texto que ainda pode ser editado.
function criarLimpar(campo) {
  const limpar = criarBotao('botao botao--secundario', 'button', ICONE_LIMPAR, 'Limpar');
  const atualizar = () => { limpar.hidden = !campo.value || campo.readOnly; };
  limpar.addEventListener('click', () => {
    campo.value = '';
    campo.dispatchEvent(new Event('input'));   // mesmo caminho da digitação: tira o aviso e esconde o botão
    campo.focus();
  });
  campo.addEventListener('input', atualizar);
  atualizar();
  return { limpar, atualizar };
}

function mostrarResposta(m) {
  const abrir = criarElemento('button', { class: 'botao botao--largo', type: 'button' });
  abrir.innerHTML = ICONE_RESPONDER;   // só o ícone fixo; o texto entra como texto
  abrir.append(criarElemento('span', { class: 'botao__texto' }, 'Responder solicitação'));

  const campo = criarElemento('textarea', { class: 'resposta__campo', id: 'resposta-texto', rows: '4', 'aria-describedby': 'resposta-situacao' });
  const situacao = criarElemento('p', { class: 'resposta__situacao', id: 'resposta-situacao', role: 'status' });
  const informacao = criarElemento('p', { class: 'resposta__informacao', role: 'status' });   // próximo passo (e-mail aberto), em destaque, abaixo dos botões
  const sucesso = criarElemento('p', { class: 'resposta__sucesso', role: 'status' });   // sucesso de verdade: marcada como enviada (RF-11)
  // RN-22: linha pequena que diz como liberar uma nova resposta enquanto a resposta está aberta.
  const trava = criarElemento('p', { class: 'aviso__detalhe', id: 'resposta-trava' },
    'Nova resposta liberada depois de "Marcar como enviada" ou "Cancelar".');
  trava.hidden = true;
  const enviar = criarBotao('botao', 'submit', ICONE_ENVIAR, 'Responder via e-mail');
  const marcar = criarBotao('botao botao--destaque', 'button', ICONE_MARCAR, 'Marcar como enviada');
  marcar.hidden = true;   // só aparece depois de abrir o e-mail
  const cancelar = criarBotao('botao botao--secundario', 'button', ICONE_CANCELAR, 'Cancelar');
  const { limpar, atualizar: atualizarLimpar } = criarLimpar(campo);
  // RN-22 [U] 09/12/2026: depois de marcada, uma nova resposta à mesma solicitação começa por aqui (RN-09).
  const complementar = criarBotao('botao', 'button', ICONE_RESPONDER, 'Complementar resposta');
  complementar.hidden = true;
  // RN-22 [U] 09/12/2026: fecha a operação de resposta e volta a tela ao início (não é "Encerrar solicitação", que encerra a demanda).
  const encerrarResposta = criarBotao('botao botao--secundario', 'button', ICONE_MARCAR, 'Encerrar e voltar ao início');
  encerrarResposta.hidden = true;
  const formulario = criarElemento('form', { class: 'resposta__formulario', novalidate: '' },
    criarElemento('label', { class: 'resposta__rotulo', for: 'resposta-texto' }, 'Resposta'),
    montarConferencia(m),
    campo, situacao,
    criarElemento('div', { class: 'resposta__acoes' }, enviar, marcar, cancelar, limpar, complementar, encerrarResposta), informacao, trava, sucesso);
  formulario.hidden = true;

  // RN-22: resposta aberta = de "Responder via e-mail" até "Marcar como enviada" ou "Cancelar".
  // Aberta: o texto fica só para leitura e "Responder via e-mail" some [U] 09/12/2026. Fechada: o botão volta.
  const travarResposta = (aberta) => {
    enviar.hidden = aberta;
    campo.readOnly = aberta;
    marcar.hidden = !aberta;
    trava.hidden = !aberta;
    atualizarLimpar();   // com a resposta aberta, o texto é só leitura: sem "Limpar"
  };

  // Erro (E05, E06): junto da caixa de texto. Informação (e-mail aberto) e sucesso: abaixo dos botões.
  const avisar = (texto, ehErro) => {
    situacao.textContent = ehErro ? texto : '';
    situacao.classList.toggle('aviso', ehErro);
    informacao.textContent = ehErro ? '' : texto;
    sucesso.textContent = '';
    if (ehErro) campo.setAttribute('aria-invalid', 'true'); else campo.removeAttribute('aria-invalid');
  };

  abrir.addEventListener('click', () => {
    abrir.hidden = true;
    formulario.hidden = false;
    campo.focus();
  });

  // RF-11: só um retorno visual, sem gravar. RN-22 [U] 09/12/2026: marcar fecha a resposta; "Responder via e-mail",
  // "Marcar" e "Cancelar" somem, fica o aviso e aparece "Complementar resposta" (RN-09: várias respostas em sequência).
  marcar.addEventListener('click', () => {
    [enviar, marcar, cancelar, trava].forEach((elemento) => { elemento.hidden = true; });
    complementar.hidden = false;
    encerrarResposta.hidden = false;
    avisar('', false);
    campo.dataset.concluida = 'sim';   // o texto já cumpriu a função: não volta como rascunho
    sucesso.textContent = 'Marcada como enviada só nesta tela. A marcação não foi gravada.';
    complementar.focus();
  });

  // Complementar: reabre o formulário para uma nova resposta, com o campo limpo (uma resposta aberta por vez, RN-22).
  complementar.addEventListener('click', () => {
    complementar.hidden = true;
    encerrarResposta.hidden = true;
    delete campo.dataset.concluida;
    campo.value = '';
    avisar('', false);
    travarResposta(false);
    cancelar.hidden = false;
    campo.focus();
  });

  // Encerrar e voltar ao início [U] 09/12/2026: fecha a operação de resposta, sem recarregar e sem nova busca. Nada é gravado.
  // v8: o início é a lista. A janela se fecha e o aviso aparece acima da lista; para atuar de novo, abrir um item.
  encerrarResposta.addEventListener('click', () => {
    fecharItem(false);   // o foco vai para o aviso acima da lista, não para o olho
    avisarNaLista('Resposta encerrada. A resposta não foi gravada.', 'Para atuar de novo, abra uma solicitação da lista.');
  });

  cancelar.addEventListener('click', () => {   // fecha a caixa e limpa o texto
    campo.value = '';
    avisar('', false);
    travarResposta(false);
    formulario.hidden = true;
    abrir.hidden = false;
    abrir.focus();
  });

  campo.addEventListener('input', () => { if (situacao.textContent || informacao.textContent || sucesso.textContent) avisar('', false); });

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    if (enviar.hidden) return;   // RN-22: com a resposta aberta, não abre outra
    const texto = campo.value.trim();
    if (!texto) {   // RN-07: resposta vazia não sai (E05)
      avisar('Escreva a resposta antes de enviar.', true);
      campo.focus();
      return;
    }
    const aba = window.open(montarEnderecoResposta(m, texto), '_blank');
    if (!aba) {   // E06: o navegador bloqueou a nova aba
      avisar('Não foi possível abrir o e-mail. Permita novas abas neste navegador e tente de novo.', true);
      return;
    }
    aba.opener = null;   // a aba do e-mail não controla o Órbita
    avisar('Resposta aberta numa nova aba do e-mail. O envio é feito por lá.', false);
    travarResposta(true);   // RN-22
    marcar.focus();
  });

  return criarElemento('section', { class: 'resposta', 'aria-label': 'Responder solicitação' }, abrir, formulario);
}

/* ---------- Encerrar solicitação (versão 4: RF-16, RN-16) ---------- */

// Modo de exemplo (sem leitor): simula o encerramento na própria tela; nada sai.
function encerrarExemplo(parametros) {
  const item = EXEMPLO.itens.find((i) => i.id === parametros.id) || EXEMPLO.itens[0];
  if (!parametros.justificativa.trim()) return { erro: 'E07', mensagem: 'Escreva a justificativa antes de encerrar.' };
  const ja = estaEncerrada(item);
  if (!ja) Object.assign(item, { estado: 'encerrada', encerrada_em: new Date().toISOString(), encerrada_por: 'equipe', justificativa: parametros.justificativa.trim() });
  return { ok: true, ja_estava_encerrada: ja, exemplo: true };
}

// Ícone de encerrar: círculo com check ("resolvida"; antes caixa de arquivo, que remetia a arquivamento) [U] 20/12/2026.
const ICONE_ENCERRAR = '<svg class="botao__icone botao__icone--encerrar" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="m8 12.5 2.8 2.8L16.5 9.5"></path></svg>';

function mostrarEncerrar(m) {
  // [U] 20/12: mesmo padrão neomórfico de "Responder solicitação" (ícone e texto em azul; antes cinza-azulado, botao--secundario).
  const abrir = criarElemento('button', { class: 'botao botao--largo', type: 'button' });
  abrir.innerHTML = ICONE_ENCERRAR;   // só o ícone fixo; o texto entra como texto
  abrir.append(criarElemento('span', { class: 'botao__texto' }, 'Encerrar solicitação'));
  const campo = criarElemento('textarea', { class: 'resposta__campo', id: 'encerrar-texto', rows: '4', maxlength: '500', 'aria-describedby': 'encerrar-ajuda encerrar-situacao' });
  const situacao = criarElemento('p', { class: 'resposta__situacao', id: 'encerrar-situacao', role: 'status' });
  const confirmar = criarBotao('botao', 'submit', ICONE_ENCERRAR, 'Confirmar encerramento');
  const textoConfirmar = confirmar.querySelector('.botao__texto');
  const cancelar = criarBotao('botao botao--secundario', 'button', ICONE_CANCELAR, 'Cancelar');
  const { limpar, atualizar: atualizarLimpar } = criarLimpar(campo);
  const formulario = criarElemento('form', { class: 'resposta__formulario', novalidate: '' },
    criarElemento('label', { class: 'resposta__rotulo', for: 'encerrar-texto' }, 'Justificativa'),
    criarElemento('p', { class: 'resposta__ajuda', id: 'encerrar-ajuda' },
      'Explique por que a demanda está sendo encerrada (até 500 caracteres). A justificativa vai por e-mail para o solicitante. ' +
      'Depois de encerrada, a demanda não pode ser reaberta.'),
    campo, situacao, criarElemento('div', { class: 'resposta__acoes' }, confirmar, cancelar, limpar));
  formulario.hidden = true;

  const avisar = (texto) => {
    situacao.textContent = texto;
    situacao.classList.toggle('aviso', !!texto);
    if (texto) campo.setAttribute('aria-invalid', 'true'); else campo.removeAttribute('aria-invalid');
  };

  abrir.addEventListener('click', () => { abrir.hidden = true; formulario.hidden = false; campo.focus(); });
  cancelar.addEventListener('click', () => { campo.value = ''; avisar(''); atualizarLimpar(); formulario.hidden = true; abrir.hidden = false; abrir.focus(); });
  campo.addEventListener('input', () => { if (situacao.textContent) avisar(''); });

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const justificativa = campo.value.trim();
    if (!justificativa) {   // RN-16: sem justificativa, não encerra (E07)
      avisar('Escreva a justificativa antes de encerrar.');
      campo.focus();
      return;
    }
    [confirmar, cancelar, limpar].forEach((botao) => { botao.disabled = true; });
    campo.readOnly = true;   // o texto enviado não muda durante o envio
    textoConfirmar.textContent = 'Encerrando…';
    carregarEmails({ acao: 'encerrar', id: m.id, justificativa }).then((r) => {
      if (!respostaValida(r) && !(r && r.ok)) throw erroE04();
      if (r.erro) throw new Error(r.mensagem);
      lista.secoes.delete('encerrar|' + m.id);   // concluído: a justificativa não volta como rascunho
      buscarSolicitacao(r.exemplo ? 'Modo de exemplo: demanda encerrada só nesta tela. Nenhum e-mail foi enviado.'
        : r.ja_estava_encerrada ? 'Esta demanda já estava encerrada. Nada foi enviado de novo.'
        : 'Demanda encerrada. E-mail com a justificativa enviado ao solicitante.', m.id);
    }).catch((erro) => {
      const aviso = AVISOS_DO_LEITOR[erro.codigo];   // E01, E04: mesmo texto da busca
      const motivo = aviso ? aviso.principal + ' ' + aviso.detalhe : erro.message + (erro.detalhe ? ' ' + erro.detalhe : '');
      avisar('Não foi possível encerrar agora. ' + motivo);
      if (lista.abertoId !== m.id) avisarNaLista('Não foi possível encerrar agora' + (m.registro ? ' a solicitação ' + m.registro : '') + '.', motivo);   // janela já fechada
      [confirmar, cancelar, limpar].forEach((botao) => { botao.disabled = false; });
      campo.readOnly = false;
      textoConfirmar.textContent = 'Confirmar encerramento';
    });
  });

  return criarElemento('section', { class: 'resposta', 'aria-label': 'Encerrar solicitação' }, abrir, formulario);
}

// Avisos da tela (catálogo de erros): linha principal para o usuário + linha pequena com o detalhe.
// E01, E02 e E04 nascem na tela [U] 08/12/2026; E03 vem do leitor.
// Código do leitor sem texto aqui = mostra a mensagem do leitor (o leitor não precisa de nova versão para o texto mudar).
const AVISOS_DO_LEITOR = {
  E01: { principal: 'A atualização não obteve resposta.', detalhe: 'O leitor não respondeu em 60 segundos.' },
  E02: { principal: 'A atualização não está configurada.', detalhe: 'Link do leitor não informado. A tela exibe solicitações de exemplo.' },
  E04: { principal: 'A atualização retornou um dado inválido.', detalhe: 'A resposta do leitor não pôde ser lida.' },
  E03: {
    principal: 'Nenhuma solicitação identificada: o sistema ainda não tem critérios para reconhecer e-mails de solicitação.',
    detalhe: 'A atualização ainda não tem palavras-chave. Peça ao responsável pelo sistema para cadastrar pelo menos uma.'
  }
};

function mostrarAvisoDoLeitor(dados) {
  const aviso = AVISOS_DO_LEITOR[dados.erro];
  if (!aviso) {
    raiz.append(criarElemento('p', { class: 'aviso' }, dados.mensagem));
    return;
  }
  raiz.append(criarElemento('div', { class: 'aviso' },
    criarElemento('p', { class: 'aviso__principal' }, aviso.principal),
    criarElemento('p', { class: 'aviso__detalhe' }, aviso.detalhe)));
}

function mostrarErro(erro) {
  if (erro.codigo) { mostrarAvisoDoLeitor({ erro: erro.codigo }); return; }   // E01, E04
  if (erro.detalhe) {   // leitor inacessível: principal + linha pequena [U] 09/12/2026
    raiz.append(criarElemento('div', { class: 'aviso' },
      criarElemento('p', { class: 'aviso__principal' }, erro.message),
      criarElemento('p', { class: 'aviso__detalhe' }, erro.detalhe)));
    return;
  }
  raiz.append(criarElemento('p', { class: 'aviso' }, 'Não foi possível ler os e-mails agora. ' + erro.message));
}

// E04: a resposta do leitor precisa ser um objeto com "erro" (texto) ou "itens" (lista de objetos).
function respostaValida(dados) {
  if (!dados || typeof dados !== 'object' || Array.isArray(dados)) return false;
  if (typeof dados.erro === 'string') return true;
  return Array.isArray(dados.itens) && dados.itens.every((item) => item && typeof item === 'object' && !Array.isArray(item));
}
const erroE04 = () => Object.assign(new Error('A resposta do leitor não pôde ser lida.'), { codigo: 'E04' });
const leitorConfigurado = () => Boolean((window.ORBITA_CONFIG || {}).leitorUrl);

/* ---------- Atualização automática (versão 9: RF-27) ---------- */
// Bloco logo abaixo de "Atualizar solicitações" [U] 22/12: tem de ficar claro que é o cronômetro da atualização das solicitações.
// Anel que se esvazia até a próxima atualização; título; contagem em destaque; última hora em segundo plano.
// "min" e "s" na contagem: "3:49" se confundia com hora do dia. Última = última leitura automática concluída, informada pelo leitor.
// Sem valor: nenhuma leitura automática até agora, e sem contagem.
const ANEL = '<svg class="leitura__anel" aria-hidden="true" focusable="false" viewBox="0 0 48 48" fill="none" stroke-width="3" stroke-linecap="round"><path class="leitura__anel-fundo" d="M24 5h7a12 12 0 0 1 12 12v14a12 12 0 0 1-12 12H17A12 12 0 0 1 5 31V17A12 12 0 0 1 17 5z"></path><path class="leitura__anel-tempo" pathLength="100" d="M24 5h7a12 12 0 0 1 12 12v14a12 12 0 0 1-12 12H17A12 12 0 0 1 5 31V17A12 12 0 0 1 17 5z"></path><path class="leitura__ponteiros" d="M24 15.5V24l5.5 3.5"></path></svg>';
const ehHoje = (iso) => new Date(iso).toDateString() === new Date().toDateString();
function textoUltima(iso) {   // de hoje: só a hora; de outro dia: com a data
  const hora = new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  return ehHoje(iso) ? 'Última às ' + hora : 'Última em ' + new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) + ' às ' + hora;
}
function montarLeitura(iso) {
  const atributos = { class: 'leitura', 'aria-live': 'off' };   // muda a cada leitura e a cada segundo: não é anunciada
  if (iso) Object.assign(atributos, { title: 'Última atualização automática: ' + dataCompleta(iso), 'data-em': iso });   // dica do mouse, com o ano
  const bloco = criarElemento('div', atributos);
  bloco.innerHTML = ANEL;   // só o desenho fixo
  const dados = criarElemento('p', { class: 'leitura__dados' });
  if (iso && leitorConfigurado()) dados.append(criarElemento('span', { class: 'leitura__proxima', role: 'timer' }), ' ');   // no modo exemplo não há próxima
  dados.append(criarElemento('span', { class: 'leitura__ultima' }, iso ? textoUltima(iso) : 'Nenhuma registrada'));
  bloco.append(criarElemento('div', { class: 'leitura__texto' },
    criarElemento('p', { class: 'leitura__titulo' }, 'Atualização automática das solicitações'), dados));
  pintarCronometro(bloco);
  return bloco;
}

// Cronômetro: PREVISÃO feita na tela (o leitor não sabe a hora do próximo disparo; consultá-la pediria permissão nova à conta).
// Previsão = última leitura + intervalo. O intervalo começa em 5 minutos e passa a ser o observado entre duas leituras seguidas.
const INTERVALOS_MIN = [1, 5, 10, 15, 30];   // intervalos em minutos que o acionador aceita
const TOLERANCIA_MS = 90000;                 // atraso aceito antes de retirar a previsão
const CONSULTA_NO_ZERO_MS = 10000;           // chegou a hora: consulta a cada 10 s, até a leitura aparecer ou a tolerância acabar
const cronometro = { em: null, intervalo: 5 * 60000, consultaEm: 0, relogio: 0, lendo: false };
const agoraDoLeitor = () => Date.now() + cronometro.relogio;   // corrige a diferença entre o relógio do computador e o do leitor

function registrarLeitura(iso, geradoEm) {
  if (geradoEm) cronometro.relogio = Date.parse(geradoEm) - Date.now();
  const em = iso ? Date.parse(iso) : null;
  const seguida = Date.now() - cronometro.consultaEm < 1.5 * INTERVALO_CONSULTA_MS;   // sem consultas perdidas (aba oculta, falha)
  const minutos = em && cronometro.em ? (em - cronometro.em) / 60000 : 0;
  if (seguida && minutos > .5) {   // menos que isso: leitura rodada à mão, não conta
    cronometro.intervalo = 60000 * INTERVALOS_MIN.reduce((a, b) => (Math.abs(b - minutos) < Math.abs(a - minutos) ? b : a));
  }
  if (!cronometro.em || em > cronometro.em) cronometro.em = em;
  cronometro.consultaEm = Date.now();
}

const faltaParaProxima = () => cronometro.em + cronometro.intervalo - agoraDoLeitor();
function textoProxima() {
  if (cronometro.lendo) return 'Atualizando agora…';
  const falta = Math.min(faltaParaProxima(), cronometro.intervalo);
  if (falta <= -TOLERANCIA_MS) return 'Próxima sem previsão';
  const segundos = Math.ceil(falta / 1000);
  if (segundos <= 0) return 'Próxima em instantes';
  return 'Próxima em ' + (segundos >= 60 ? Math.floor(segundos / 60) + ' min ' : '') + String(segundos % 60).padStart(2, '0') + ' s';
}

// Escreve a contagem e desenha o anel: cheio = acabou de atualizar; vazio = chegou a hora.
function pintarCronometro(bloco) {
  const proxima = bloco.querySelector('.leitura__proxima');
  if (!proxima) return;
  const trocar = (alvo, texto) => { if (alvo.textContent !== texto) alvo.textContent = texto; };
  trocar(proxima, textoProxima());
  trocar(bloco.querySelector('.leitura__ultima'), textoUltima(bloco.dataset.em));   // virou o dia: passa a mostrar a data
  bloco.classList.toggle('leitura--lendo', cronometro.lendo);
  const parte = Math.max(0, Math.min(1, faltaParaProxima() / cronometro.intervalo));
  bloco.style.setProperty('--falta', (100 * parte).toFixed(1));
}

function atualizarCronometro() {
  const bloco = raiz.querySelector('.leitura');
  if (!bloco || !bloco.dataset.em || document.hidden || !leitorConfigurado()) return;
  pintarCronometro(bloco);
  const falta = faltaParaProxima();
  if (falta <= 0 && falta > -TOLERANCIA_MS && Date.now() - cronometro.consultaEm >= CONSULTA_NO_ZERO_MS && consultasEmEspera === 0) consultarLeitura();
}

/* ---------- Lista de solicitações (versão 8: RN-25, RF-23 a RF-25) ---------- */
// Estado da lista, só na memória da página (nada é gravado): itens devolvidos pelo leitor, quantos estão
// exibidos, qual está aberto na janela e as seções de responder e de encerrar de cada solicitação (secoes: rascunhos, ver montarSecao).
const lista = { itens: [], exibidos: 0, abertoId: null, elementos: new Map(), devolverFoco: true, faixaDispensada: null, secoes: new Map(),
  partes: null, versao: undefined, busca: 0 };   // v9: partes = elementos da lista na tela; versao = caixa_mudou_em da lista exibida; busca = nº da busca

// Revisão da v8 [U] 20/12: ícones de linha, decorativos (aria-hidden), no traço fino dos botões. O texto continua; o ícone só ajuda a achar.
// Estado do item: relógio, pessoa com relógio, pessoa com check, triângulo, círculo com check [U] 20/12/2026. CAU = etiqueta; CAU sem número = aviso discreto; Para = seta de envio.
const ICONES_ESTADO = {
  recebida: '<svg class="icone-linha" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>',
  sem: '<svg class="icone-linha" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7.5" r="3.5"></circle><path d="M3 20v-.5a6 6 0 0 1 8.6-5.4"></path><circle cx="17" cy="16.5" r="4.5"></circle><path d="M17 14.3v2.2l1.4 1"></path></svg>',
  sim: '<svg class="icone-linha" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7.5" r="3.5"></circle><path d="M3 20v-.5a6 6 0 0 1 8.6-5.4"></path><circle cx="17" cy="16.5" r="4.5"></circle><path d="m15 16.6 1.4 1.4 2.6-2.7"></path></svg>',
  nao: '<svg class="icone-linha" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 21.5 20h-19z"></path><path d="M12 10v4.5"></path><path d="M12 17.3v.1"></path></svg>',
  encerrada: '<svg class="icone-linha" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="m8 12.5 2.8 2.8L16.5 9.5"></path></svg>'
};
const ICONES_LINHA = {
  etiqueta: '<svg class="icone-linha" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h8.5l9.5 9.5-8.5 8.5L3 11.5z"></path><path d="M7.5 7.5h.01"></path></svg>',
  aviso: '<svg class="icone-linha" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7.5v5"></path><path d="M12 16.2v.1"></path></svg>',
  envio: '<svg class="icone-linha" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3 10.5 13.5"></path><path d="M21 3l-6.5 18-4-7.5L3 9.5z"></path></svg>',
  // [U] 20/12 (5): rótulo Assunto = linhas de texto.
  assunto: '<svg class="icone-linha" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h10"></path></svg>',
  // [U] 20/12: número de registro = documento com cerquilha (número); recebimento = calendário.
  registro: '<svg class="icone-linha" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"></path><path d="M14 3v5h5"></path><path d="M10 11.5 9 18M14 11.5 13 18M8.2 13.5h6.6M7.7 16h6.6"></path></svg>',
  calendario: '<svg class="icone-linha" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="1.5"></rect><path d="M3.5 10h17"></path><path d="M8 3v4M16 3v4"></path></svg>'
};
// Ícone fixo (HTML do próprio código) + texto (entra como texto, nunca como HTML).
function comIcone(tag, atributos, icone, texto) {
  const elemento = criarElemento(tag, atributos);
  elemento.innerHTML = icone;
  elemento.append(criarElemento('span', {}, texto));
  return elemento;
}

// RF-23: estado do item, com a mesma chave da faixa do detalhe.
// [U] 22/12: status em duas palavras, uma linha só. Quem age e o que falta: na faixa da janela (SITUACOES_ENTREGA).
const ESTADOS_ITEM = {
  recebida: 'Aguardando equipe', sem: 'Aguardando solicitante', sim: 'Entrega confirmada',
  nao: 'Entrega contestada', encerrada: 'Demanda encerrada'
};
// [U] 20/12: ver detalhes = olho (antes, seta para baixo). Abre a janela de detalhes; não tem estado aberto/fechado na lista.
const ICONE_VER = '<svg class="item__olho-icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
// [U] 22/12: mostrar mais = círculo com sinal de mais (antes, seta para baixo).
const ICONE_MAIS = '<svg class="botao__icone botao__icone--mais" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v8M8 12h8"></path></svg>';

const textoContagem = () => 'Exibindo ' + lista.exibidos + ' de ' + lista.itens.length +
  (lista.itens.length === 1 ? ' solicitação.' : ' solicitações.');

// RF-23: um item = número de registro │ datas (Aberta; Encerrada, quando houver), estado, assunto e CAU.
// [U] 20/12: o olho, à direita, é o botão que abre a janela de detalhes; clicar no resto do card faz o mesmo (atalho do mouse).
function montarItem(m) {
  const numeros = numerosCau(m);
  const chave = chaveSituacao(m);
  const olho = criarElemento('button', { class: 'item__olho', type: 'button', 'aria-haspopup': 'dialog',
    'aria-label': 'Ver detalhes da solicitação ' + (m.registro || m.assunto || '') });
  olho.innerHTML = ICONE_VER;   // só o ícone fixo
  const item = criarElemento('div', { class: 'item' },
    criarElemento('span', { class: 'item__topo' },
      criarElemento('span', { class: 'registro registro--item' },
        comIcone('span', { class: 'registro__numero' + (m.registro ? '' : ' registro__numero--pendente') },
          ICONES_LINHA.registro, m.registro || 'Registro não gerado'),
        montarDatas(m))),
    criarElemento('span', { class: 'item__assunto' }, m.assunto || '(sem assunto)'),
    comIcone('span', { class: 'item__cau' + (numeros.length ? '' : ' item__cau--pendente') },
      numeros.length ? ICONES_LINHA.etiqueta : ICONES_LINHA.aviso,
      numeros.length ? 'CAU: ' + numeros.join(', ') : 'CAU: número não recebido'),
    // [U] 20/12: estado ao lado esquerdo do olho, no mesmo eixo (coluna direita do item); antes, solto no alto da linha do registro
    comIcone('span', { class: 'item__estado item__estado--' + chave }, ICONES_ESTADO[chave], ESTADOS_ITEM[chave]),
    olho);
  item.addEventListener('click', () => abrirItem(m.id));
  const li = criarElemento('li', { class: 'lista__item' }, item);
  lista.elementos.set(m.id, { li, olho, m });
  return li;
}

/* ---------- Janela de detalhes (revisão da v8 [U] 20/12: substitui a sanfona) ---------- */
// Abre sobre a lista, na mesma tela, com o fundo escurecido. Fecha pelo botão Fechar, pela tecla Esc ou por clique fora.
// Janela nativa do navegador (dialog + showModal): prende o foco dentro dela e deixa a lista inerte enquanto está aberta.
// Ao fechar, o foco volta ao olho do item. A nova busca depois do encerramento mantém a janela aberta com os dados novos.
// [U] 22/12: X de fechar no mesmo padrão do X que dispensa o aviso: vermelho e de traço grosso (3). Só os dois X são grossos.
const ICONE_FECHAR = '<svg class="janela__fechar-icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"></path></svg>';
let janela = null;
function criarJanela() {
  const fechar = criarElemento('button', { class: 'janela__fechar', type: 'button', title: 'Fechar', 'aria-label': 'Fechar detalhes' });
  fechar.innerHTML = ICONE_FECHAR;   // [U] 22/12: só o X; a dica do mouse e o nome acessível dizem a função
  const conteudo = criarElemento('div', { class: 'janela__conteudo' });
  // [U] 20/12: cabeçalho = número de registro e data, grandes, fora do cartão, na mesma linha do botão Fechar (44 px, canto arredondado). Sem faixa vazia em cima.
  const cabecalho = criarElemento('div', { class: 'janela__cabecalho' });
  const dialogo = criarElemento('dialog', { class: 'janela', 'aria-labelledby': 'janela-registro janela-titulo', 'aria-modal': 'true' },
    criarElemento('div', { class: 'janela__caixa' }, criarElemento('div', { class: 'janela__barra' }, cabecalho, fechar), conteudo));
  fechar.addEventListener('click', () => fecharItem());
  // Esc: fecha com o mesmo fade. Tratado também no teclado: no 2º Esc seguido, o navegador fecharia a janela sem perguntar ao código.
  dialogo.addEventListener('keydown', (evento) => { if (evento.key === 'Escape' && !evento.isComposing) { evento.preventDefault(); fecharItem(); } });
  dialogo.addEventListener('cancel', (evento) => { evento.preventDefault(); fecharItem(); });
  dialogo.addEventListener('click', (evento) => { if (evento.target === dialogo) fecharItem(); });   // clique fora da caixa (no fundo escurecido)
  document.body.append(dialogo);
  janela = { dialogo, conteudo, cabecalho };
  return janela;
}

// Rascunho [U] 22/12: a janela sempre fecha; ao reabrir a mesma solicitação, a seção volta como estava (formulário aberto e texto).
// Um rascunho por solicitação e por seção (responder, encerrar), só na memória da página: recarregar a página apaga; nova busca não.
// Sem texto, ou com a resposta já marcada como enviada, a seção começa do zero. Rascunho não impede responder outra solicitação (RN-22).
function montarSecao(nome, m, criar) {
  const chave = nome + '|' + m.id;
  const guardada = lista.secoes.get(chave);
  const campo = guardada && guardada.querySelector('.resposta__campo');
  if (campo && campo.value.trim() && !campo.dataset.concluida) return guardada;
  const secao = criar(m);
  lista.secoes.set(chave, secao);
  return secao;
}

// RF-24: abrir mostra, na janela, a faixa, o cartão e os botões de hoje. avisoFinal = sucesso do encerramento.
function abrirItem(id, avisoFinal) {
  const el = lista.elementos.get(id);
  if (!el) return;
  const j = janela || criarJanela();
  clearTimeout(j.fechando);
  j.dialogo.classList.remove('janela--fechando');
  limparAvisoDaLista();
  j.conteudo.replaceChildren();
  if (!j.dialogo.open || lista.abertoId !== id) lista.faixaDispensada = null;   // reabrir a janela traz o aviso de volta
  const acoes = criarElemento('div', { class: 'acoes' });
  j.cabecalho.replaceChildren(montarRegistro(el.m));
  mostrarSolicitacao(el.m, j.conteudo, lista.faixaDispensada !== el.m.id + '|' + chaveSituacao(el.m));
  const titulo = j.conteudo.querySelector('.solicitacao__titulo');
  if (titulo) titulo.id = 'janela-titulo';
  if (!estaEncerrada(el.m)) {   // encerrada não muda mais: sem responder e sem encerrar (RN-16)
    acoes.append(montarSecao('responder', el.m, mostrarResposta), montarSecao('encerrar', el.m, mostrarEncerrar));
  }
  if (typeof avisoFinal === 'string') acoes.append(criarElemento('section', { class: 'resposta resposta--aviso' },
    criarElemento('p', { class: 'resposta__sucesso', role: 'status' }, avisoFinal)));
  if (acoes.childElementCount) j.conteudo.append(acoes);
  lista.abertoId = id;
  lista.devolverFoco = true;
  if (!j.dialogo.open) { j.dialogo.showModal(); j.dialogo.querySelector('.janela__caixa').scrollTop = 0; irAoRascunho(acoes); }
}

// Rascunho guardado: a janela reabre já no campo, com o cursor no fim do texto (o campo fica abaixo do cartão e passaria despercebido).
function irAoRascunho(acoes) {
  const campo = [...acoes.querySelectorAll('.resposta__campo')].find((c) => c.value.trim());
  if (!campo) return;
  campo.focus({ preventScroll: true });
  campo.setSelectionRange(campo.value.length, campo.value.length);
  campo.closest('form').scrollIntoView({ block: 'nearest' });
}

// Fade de saída: 200 ms (o item já conta como fechado na hora). Com "reduzir movimento" ligado no sistema, fecha na hora.
const TEMPO_FECHAR_MS = 200;
const reduzirMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// devolverFoco = false quando outro elemento recebe o foco depois (ex.: aviso acima da lista).
function fecharItem(devolverFoco = true) {
  const id = lista.abertoId;
  lista.abertoId = null;
  if (!janela || !janela.dialogo.open) return;
  const terminar = () => {
    janela.dialogo.classList.remove('janela--fechando');
    janela.dialogo.close();
    janela.conteudo.replaceChildren();
    const el = lista.elementos.get(id);
    // [U] 20/12: foco devolvido ao olho sem o anel azul (fica só o relevo afundado); o anel aparece ao navegar com Tab
    if (devolverFoco && el && el.olho.isConnected) devolverFocoAoOlho(el.olho);
  };
  if (reduzirMovimento()) { terminar(); return; }
  janela.dialogo.classList.add('janela--fechando');
  janela.fechando = setTimeout(terminar, TEMPO_FECHAR_MS);
}

function devolverFocoAoOlho(olho) {
  olho.classList.add('item__olho--retorno');
  olho.addEventListener('blur', () => olho.classList.remove('item__olho--retorno'), { once: true });
  olho.focus({ focusVisible: false });
}

// Aviso acima da lista (ex.: "Resposta encerrada."). Some quando outro item é aberto.
function avisarNaLista(principal, detalhe) {
  const area = raiz.querySelector('.lista__aviso');
  if (!area) return;
  area.replaceChildren(criarElemento('p', { class: 'aviso__principal' }, principal), detalhe ? criarElemento('p', { class: 'aviso__detalhe' }, detalhe) : '');
  area.hidden = false;
  if (!lista.abertoId) area.focus();   // com uma janela aberta, o foco fica nela
}
function limparAvisoDaLista() {
  const area = raiz.querySelector('.lista__aviso');
  if (area) { area.replaceChildren(); area.hidden = true; }
}

// RF-25: "Mostrar mais N solicitações" (com 1: "Mostrar mais 1 solicitação") [U] 22/12, embaixo da lista, acrescenta os próximos itens. Some no fim.
function mostrarMais(ol, contagem, botaoMais) {
  const inicio = lista.exibidos;
  lista.exibidos = Math.min(lista.itens.length, inicio + TAMANHO_PAGINA);
  lista.itens.slice(inicio, lista.exibidos).forEach((m, i) => ol.append(montarItem(m)));
  atualizarRodape(contagem, botaoMais);
}

function atualizarRodape(contagem, botaoMais) {
  contagem.textContent = textoContagem();
  const restantes = lista.itens.length - lista.exibidos;
  botaoMais.hidden = restantes <= 0;
  const proximas = Math.min(TAMANHO_PAGINA, restantes);
  botaoMais.querySelector('.botao__texto').textContent = 'Mostrar mais ' + proximas + (proximas === 1 ? ' solicitação' : ' solicitações');
}

function mostrarLista(itens, exibidosAntes) {
  lista.itens = itens;
  lista.exibidos = 0;
  lista.elementos = new Map();
  const contagem = criarElemento('p', { class: 'lista__contagem', role: 'status' });
  const aviso = criarElemento('div', { class: 'aviso lista__aviso', role: 'status', tabindex: '-1' });
  aviso.hidden = true;
  const ol = criarElemento('ol', { class: 'lista__itens' });
  const botaoMais = criarBotao('botao botao--largo botao--secundario lista__mais', 'button', ICONE_MAIS, 'Mostrar mais');
  botaoMais.addEventListener('click', () => {
    const proximo = lista.exibidos;
    mostrarMais(ol, contagem, botaoMais);
    const el = lista.elementos.get((lista.itens[proximo] || {}).id);
    if (el) el.olho.focus();   // o foco vai para o olho do primeiro item novo
  });
  raiz.append(criarElemento('section', { class: 'lista', 'aria-label': 'Solicitações' },
    // [U] 17/12: sem a seção de título; o título fica só para leitor de tela e a contagem desce para junto do "Mostrar mais".
    criarElemento('h1', { class: 'lista__titulo' }, 'Solicitações'), aviso, ol, contagem, botaoMais));
  lista.partes = { ol, contagem, botaoMais };
  do mostrarMais(ol, contagem, botaoMais); while (lista.exibidos < Math.min(exibidosAntes || 0, lista.itens.length));
}

// Busca de novo no leitor sem recarregar a página (RF-08). Também faz a primeira carga.
// Versão 4: avisoFinal (opcional) = mensagem de sucesso mostrada depois da nova busca (ex.: encerramento).
// Versão 8: refaz a lista; mantém quantos itens estavam exibidos. Janela aberta [U] 20/12: continua aberta, com os dados novos;
// se a solicitação não vier mais, ou a busca falhar, a janela fecha e a tela mostra o aviso.
// avisoId = solicitação do avisoFinal: se a janela dela já foi fechada, o aviso aparece acima da lista.
function buscarSolicitacao(avisoFinal, avisoId) {
  const exibidosAntes = lista.exibidos;
  lista.busca += 1;
  botaoBuscar.disabled = true;
  textoBuscar.textContent = 'Atualizando…';
  botaoBuscar.classList.add('botao--girando');
  raiz.setAttribute('aria-busy', 'true');
  carregarEmails().then((dados) => {
    if (!respostaValida(dados)) throw erroE04();
    const abertoAntes = lista.abertoId;   // lido só agora: a janela pode ter sido fechada durante a busca
    raiz.replaceChildren();   // refaz a lista; os rascunhos continuam (lista.secoes)
    lista.partes = null;
    lista.versao = dados.caixa_mudou_em;
    if (!leitorConfigurado()) mostrarAvisoDoLeitor({ erro: 'E02' });   // E02: avisa e segue com o exemplo
    if (dados.erro) {   // erro avisado pelo leitor (ex.: E03): aviso do catálogo, sem prefixo
      fecharItem(false);
      mostrarAvisoDoLeitor(dados);
      return;
    }
    if ('leitura_automatica_em' in dados) registrarLeitura(dados.leitura_automatica_em, dados.gerado_em);
    if ('leitura_automatica_em' in dados) raiz.append(montarLeitura(dados.leitura_automatica_em));   // leitor anterior à v9: sem a linha
    if (!dados.itens.length) { fecharItem(false); mostrarVazio(); return; }
    mostrarLista(dados.itens, exibidosAntes);
    if (abertoAntes && lista.elementos.has(abertoAntes)) abrirItem(abertoAntes, abertoAntes === avisoId ? avisoFinal : undefined);   // refaz a janela aberta
    else if (abertoAntes) fecharItem(false);
    if (avisoFinal && abertoAntes !== avisoId) avisarNaLista(avisoFinal);
  }).catch((erro) => {
    raiz.replaceChildren();
    lista.partes = null;
    if (lista.versao !== undefined) lista.versao = '';   // sem lista na tela: a próxima consulta tenta de novo
    fecharItem(false);
    mostrarErro(erro);
  }).finally(() => {
    raiz.removeAttribute('aria-busy');
    botaoBuscar.disabled = false;
    textoBuscar.textContent = TEXTO_BUSCAR;
  });
}

/* ---------- Tela aberta se atualiza sozinha (versão 9: RF-28) ---------- */
// De minuto em minuto, com a aba à vista, a tela pergunta ao leitor só as horas da leitura automática (não gasta chamadas
// ao Gmail). Caixa sem mudança: troca só a hora. Caixa mudou: busca a lista sem mudar o botão e troca só o que mudou.
// Janela, rascunho, rolagem, quantidade exibida e foco ficam como estavam. Falha não troca nada: a hora antiga continua à vista.
const INTERVALO_CONSULTA_MS = 60000;      // limite configurável
const CONSULTAS_APOS_FALHA = 5;           // depois de uma falha, espera 5 consultas antes de tentar de novo
let consultando = false;
let consultasEmEspera = 0;

async function consultarLeitura() {
  // versao indefinida: leitor anterior à v9 ainda implantado (não conhece a consulta) ou primeira busca ainda não terminou.
  if (consultando || document.hidden || !leitorConfigurado() || lista.versao === undefined || botaoBuscar.disabled) return;
  if (consultasEmEspera > 0) { consultasEmEspera -= 1; return; }
  consultando = true;
  const busca = lista.busca;
  const superada = () => busca !== lista.busca;   // a pessoa buscou enquanto isso: vale a busca dela
  try {
    const situacao = await carregarEmails({ acao: 'situacao' });
    if (superada() || !situacao || typeof situacao !== 'object' || !('caixa_mudou_em' in situacao)) return;
    registrarLeitura(situacao.leitura_automatica_em);
    if (situacao.caixa_mudou_em === lista.versao) { trocarHora(situacao.leitura_automatica_em); return; }
    cronometro.lendo = true;
    atualizarCronometro();
    const dados = await carregarEmails();
    if (superada()) return;
    if (!respostaValida(dados) || dados.erro) throw erroE04();
    cronometro.lendo = false;
    registrarLeitura(dados.leitura_automatica_em, dados.gerado_em);
    if (atualizarLista(dados)) lista.versao = dados.caixa_mudou_em;
  } catch (erro) {
    consultasEmEspera = CONSULTAS_APOS_FALHA;   // silenciosa: a lista da tela continua valendo
  } finally {
    consultando = false;
    cronometro.lendo = false;
    atualizarCronometro();
  }
}

function trocarHora(iso) {
  const atual = raiz.querySelector('.leitura');
  if (atual && atual.dataset.em !== (iso || undefined)) atual.replaceWith(montarLeitura(iso));
}

// Devolve false quando não dá para atualizar agora (a próxima consulta tenta de novo).
function atualizarLista(dados) {
  if (!lista.partes || !dados.itens.length) {   // a tela mostra vazio ou erro, ou a lista ficou vazia: redesenha
    if (lista.abertoId) return false;           // nunca fecha a janela de quem está usando
    raiz.replaceChildren(montarLeitura(dados.leitura_automatica_em));
    lista.partes = null;
    if (dados.itens.length) mostrarLista(dados.itens, lista.exibidos); else mostrarVazio();
    return true;
  }
  const { ol, contagem, botaoMais } = lista.partes;
  const antes = lista.elementos;
  const exibidosAntes = new Set([...antes.keys()]);
  const focado = [...antes].find(([, el]) => el.olho === document.activeElement);
  // Rolagem: o primeiro item à vista fica no mesmo lugar. No topo da página, a solicitação nova aparece em cima.
  const ancora = window.scrollY > 0 ? [...antes].find(([id, el]) => el.li.getBoundingClientRect().bottom > 0 && dados.itens.some((m) => m.id === id)) : null;
  const alturaAntes = ancora ? ancora[1].li.getBoundingClientRect().top : 0;

  // Quantidade: tudo o que estava exibido continua exibido, mais as solicitações novas acima.
  const ultimo = dados.itens.reduce((maior, m, i) => (exibidosAntes.has(m.id) ? i : maior), -1);
  lista.itens = dados.itens;
  lista.exibidos = Math.min(dados.itens.length, Math.max(ultimo + 1, TAMANHO_PAGINA));
  lista.elementos = new Map();
  const itens = dados.itens.slice(0, lista.exibidos).map((m) => {
    const el = antes.get(m.id);
    if (!el || JSON.stringify(el.m) !== JSON.stringify(m)) return montarItem(m);
    lista.elementos.set(m.id, el);   // sem mudança: o mesmo elemento, sem piscar
    return el.li;
  });
  if (itens.length !== ol.children.length || itens.some((li, i) => li !== ol.children[i])) ol.replaceChildren(...itens);
  atualizarRodape(contagem, botaoMais);
  trocarHora(dados.leitura_automatica_em);

  if (ancora) window.scrollBy({ top: lista.elementos.get(ancora[0]).li.getBoundingClientRect().top - alturaAntes, behavior: 'instant' });
  const elFocado = focado && lista.elementos.get(focado[0]);
  if (elFocado && document.activeElement !== elFocado.olho) devolverFocoAoOlho(elFocado.olho);
  const antigo = lista.abertoId && antes.get(lista.abertoId);
  const novo = lista.abertoId && lista.elementos.get(lista.abertoId);
  if (antigo && novo && antigo !== novo) atualizarJanela(novo.m);
  return true;
}

// Janela aberta e solicitação com dado novo: troca o topo, a faixa e o cartão. Os botões e os formulários não são tocados.
// Demanda encerrada enquanto isso: os botões saem (RN-16), salvo se houver texto digitado, que não se perde.
function atualizarJanela(m) {
  const caixa = janela.dialogo.querySelector('.janela__caixa');
  const acoes = janela.conteudo.querySelector('.acoes');
  const altura = acoes ? acoes.getBoundingClientRect().top : 0;
  const comFoco = janela.dialogo.contains(document.activeElement);
  janela.cabecalho.replaceChildren(montarRegistro(m));
  [...janela.conteudo.childNodes].forEach((no) => { if (no !== acoes) no.remove(); });
  const novo = document.createDocumentFragment();
  mostrarSolicitacao(m, novo, lista.faixaDispensada !== m.id + '|' + chaveSituacao(m));
  novo.querySelector('.solicitacao__titulo').id = 'janela-titulo';
  janela.conteudo.prepend(novo);
  const temTexto = acoes && [...acoes.querySelectorAll('.resposta__campo')].some((campo) => campo.value.trim());
  if (acoes && estaEncerrada(m) && !temTexto) acoes.remove();
  else if (acoes && caixa.scrollTop > 0) caixa.scrollTop += acoes.getBoundingClientRect().top - altura;
  if (comFoco && !janela.dialogo.contains(document.activeElement)) janela.dialogo.querySelector('.janela__fechar').focus();
}

setInterval(consultarLeitura, INTERVALO_CONSULTA_MS);
setInterval(atualizarCronometro, 1000);
document.addEventListener('visibilitychange', () => {   // de volta à aba: consulta na hora
  if (!document.hidden) { consultasEmEspera = 0; consultarLeitura(); atualizarCronometro(); }
});

// As setas do botão param no fim da meia-volta em curso, sem tranco.
botaoBuscar.addEventListener('animationiteration', () => { if (!botaoBuscar.disabled) botaoBuscar.classList.remove('botao--girando'); });
botaoBuscar.addEventListener('click', () => buscarSolicitacao());
buscarSolicitacao();
