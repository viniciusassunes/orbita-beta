/* ÓRBITA · tela de Solicitação (o e-mail recebido), resposta rústica (versão 2), confirmação de entrega (versão 3)
   e encerramento da demanda (versão 4: faixa "Demanda encerrada." e botão "Encerrar solicitação" com justificativa).
   Lê as solicitações pelo leitor (Apps Script) ou, sem endereço em config.js, usa exemplos fictícios.
   A resposta não é enviada pelo Órbita: abre a tela de escrever do Gmail já preenchida, e a pessoa envia por lá.
   Avisos E01, E02 e E04 (tela, 08/12/2026) seguem o padrão do E03: frase principal + linha de detalhe.
   RN-22 (09/12/2026): uma resposta aberta por vez; a demanda continua aceitando respostas em sequência (RN-09).
   Versão 7 (17/12/2026): linha de registro no cartão, "COM261211 │ 16/12 21:39" (RF-22).
   Versão 8 (17/12/2026): LISTA de solicitações na mesma tela (RN-25, RF-23 a RF-25). Mostra todas as que o leitor devolve,
   da mais recente para a mais antiga, de 10 em 10 ("Mostrar mais"); abrir um item mostra os detalhes no lugar, com os botões.
   A tela não grava nada: quem grava o registro é o leitor. Todo texto de e-mail entra na página como TEXTO, nunca como HTML. */
'use strict';

// Modo de exemplo (sem leitor): 12 solicitações fictícias, da mais recente para a mais antiga, para mostrar a lista
// e o "Mostrar mais" (v8). A primeira é a solicitação de exemplo das versões anteriores.
const EXEMPLO = { itens: [{
  id: 'exemplo', registro: 'COM261012', entrega: null, entrega_em: null, cau: ['12345'], cau_em: '2026-10-28T10:02:00-03:00',
  estado: 'aberta', encerrada_em: null, encerrada_por: null, justificativa: null,
  assunto: 'Pedido de reunião de alinhamento — material de divulgação',
  de_nome: 'Solicitante Exemplo', de_email: 'solicitante@example.com',
  para: 'Equipe de atendimento <atendimento@example.com>',
  data: '2026-10-28T09:18:00-03:00',
  corpo: 'Olá, equipe.\n\nGostaria de marcar uma reunião de alinhamento para preparar o material de divulgação do próximo evento.\n\nPrecisamos da diagramação do documento e das peças para as redes. A publicação deve sair cerca de uma semana antes do evento.\n\nAgradeço o apoio.\nSolicitante Exemplo'
}] };
// Demais exemplos: [assunto, situação]. Situação: recebida, sem (aguardando), sim (validada), nao (contestada),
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
// Modo de exemplo: solicitacao.html?exemplo=validada mostra a faixa validada na primeira (só para ver o visual; com leitor, não vale).
if (new URLSearchParams(location.search).get('exemplo') === 'validada') {
  Object.assign(EXEMPLO.itens[0], { entrega: 'sim', entrega_em: '2026-10-29T14:30:00-03:00', resposta_enviada_em: '2026-10-28T11:00:00-03:00' });
}

// v8 (RN-25): quantidade de solicitações exibidas de cada vez na lista (limite configurável; no protótipo, 10).
const TAMANHO_PAGINA = 10;

// E01: tempo máximo de espera pelo leitor (limite configurável; no protótipo, 20 s).
const LIMITE_LEITOR_MS = 20000;

// JSONP: o leitor devolve "função(dados)"; funciona também com a página aberta por duplo clique.
// Versão 4: parametros (opcional) vai na chamada; ex.: { acao: 'encerrar', id, justificativa }.
function carregarEmails(parametros) {
  const url = (window.ORBITA_CONFIG || {}).leitorUrl;
  if (!url) return Promise.resolve(parametros ? encerrarExemplo(parametros) : EXEMPLO);
  return new Promise((ok, erro) => {
    const nome = 'orbita_cb_' + Date.now();
    const s = document.createElement('script');
    const fim = () => { clearTimeout(t); delete window[nome]; s.remove(); };
    const t = setTimeout(() => { fim(); erro(Object.assign(new Error('O leitor não respondeu em 20 segundos.'), { codigo: 'E01' })); }, LIMITE_LEITOR_MS);
    window[nome] = (dados) => { fim(); ok(dados); };
    s.onerror = () => { fim(); erro(Object.assign(new Error('A busca falhou: o leitor não pôde ser acessado.'), { detalhe: 'Causa comum: limite diário do serviço de e-mail. Tente de novo mais tarde.' })); };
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

// v8: o destino é o detalhe do item aberto na lista (antes, a tela inteira).
function mostrarSolicitacao(m, destino) {
  destino.append(montarEntrega(m), criarElemento('article', { class: 'cartao solicitacao' },
    montarVinculos(m),   // v5 [U]: número da CAU no topo do cartão, antes do rótulo
    montarRegistro(m),   // v7: número de registro e data de recebimento
    criarElemento('p', { class: 'solicitacao__rotulo' }, 'Solicitação'),
    criarElemento('h2', { class: 'solicitacao__titulo' }, m.assunto || '(sem assunto)'),
    criarElemento('div', { class: 'solicitacao__remetente' },
      criarElemento('span', { class: 'solicitacao__avatar', 'aria-hidden': 'true' }, pegarIniciais(m.de_nome)),
      criarElemento('div', {},
        criarElemento('strong', {}, m.de_nome || m.de_email),
        criarElemento('div', { class: 'solicitacao__meta' }, m.de_email + ' · ' + formatarData(m.data)))),
    criarElemento('div', { class: 'solicitacao__meta' }, 'Para: ' + m.para),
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
  return criarElemento('div', { class: 'solicitacao__vinculos' },
    criarElemento('span', { class: 'vinculo' + (temCau ? '' : ' vinculo--pendente') },
      temCau ? 'CAU: ' + numeros.join(', ') : 'CAU: número não recebido'));
}

/* ---------- Registro (versão 7: RF-22) ---------- */
// Recebimento [U] 17/12/2026: sempre data e hora, dd/mm hh:mm (ex.: 16/12 21:39).
const formatarRecebimento = (iso) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(',', '');

// [U] 17/12/2026: só o número (sem a palavra "Registro": o prefixo COM já o identifica) e, depois de um filete, o recebimento.
// Nome acessível e dica do mouse com o ano: "Recebida em 16/12/2026 21:39".
// Leitor sem registro (v6 ainda implantado, ou trava ocupada): "Registro não gerado" no lugar do número.
function montarRegistro(m) {
  const completa = 'Recebida em ' + new Date(m.data).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).replace(',', '');
  return criarElemento('p', { class: 'solicitacao__registro registro' },
    criarElemento('span', { class: 'registro__numero' + (m.registro ? '' : ' registro__numero--pendente') },
      m.registro || 'Registro não gerado'),
    criarElemento('time', { class: 'registro__recebida', datetime: m.data, title: completa, 'aria-label': completa },
      formatarRecebimento(m.data)));
}

/* ---------- Confirmação de entrega (versão 3: RF-12 a RF-14, RN-10 a RN-12) ---------- */

// Ícones da faixa: uma FORMA própria para cada mensagem [U] 06/12/2026, no traço fino dos botões.
// recebida = bandeja de entrada · sem (aguardando) = ampulheta · sim (validada) = círculo com check
// nao (contestada) = triângulo de alerta · encerrada = caixa de arquivo (a mesma do botão Encerrar).
const ICONES_ENTREGA = {
  recebida: '<svg class="entrega__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13.5 5.6 6a1.5 1.5 0 0 1 1.4-1h10a1.5 1.5 0 0 1 1.4 1L21 13.5V18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z"></path><path d="M3 13.5h5l1.5 2.5h5l1.5-2.5h5"></path></svg>',
  sem: '<svg class="entrega__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12M6 21h12"></path><path d="M7 3v3.5a5 5 0 0 0 2.2 4.1L12 12l2.8-1.4A5 5 0 0 0 17 6.5V3"></path><path d="M7 21v-3.5a5 5 0 0 1 2.2-4.1L12 12l2.8 1.4a5 5 0 0 1 2.2 4.1V21"></path></svg>',
  sim: '<svg class="entrega__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="m8 12.5 2.8 2.8L16.5 9.5"></path></svg>',
  nao: '<svg class="entrega__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 21.5 20h-19z"></path><path d="M12 10v4.5"></path><path d="M12 17.3v.1"></path></svg>',
  encerrada: '<svg class="entrega__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="5" rx="1"></rect><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9"></path><path d="M10 13h4"></path></svg>'
};

// RF-14: situação da entrega, dita pelo solicitante, numa faixa acima do cartão. Ícone + linha principal + linha pequena.
const SITUACOES_ENTREGA = {
  // v4 [U]: mensagens diretas, que dizem o que aconteceu e o que vem a seguir.
  recebida: { principal: 'Solicitação recebida. Resposta pendente.', detalhe: (data, m) => 'Recebida em ' + formatarData(m.data) + '. Sem resposta da equipe de atendimento.' },   // [U] 17/12: papel explícito, linguagem de sistema,
  sem: { principal: 'Aguardando a confirmação do solicitante.', detalhe: (data, m) => 'Resposta enviada pela equipe de atendimento em ' + formatarData(m.resposta_enviada_em) + '. Confirmação do solicitante pendente.' },
  sim: { principal: 'Entrega validada pelo solicitante.', detalhe: (data) => 'Validada pelo solicitante em ' + data + '.',
    pendencia: 'Encerramento pendente.' },   // [U] 16/12/2026: segundo alerta, dentro da faixa (o encerramento roda à mão)
  nao: { principal: 'O solicitante contestou a entrega.', detalhe: (data) => 'Contestada pelo solicitante em ' + data + '.' },
  // Versão 4 (RF-18): encerrada vale acima de tudo. Azul-escuro da marca [U] 06/12/2026 (substitui "mesmo verde da validada").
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
  return faixa;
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

// Botão com ícone fixo + texto (o texto entra como texto, nunca como HTML).
function criarBotao(classe, tipo, icone, texto) {
  const botao = criarElemento('button', { class: classe, type: tipo });
  botao.innerHTML = icone;
  botao.append(criarElemento('span', { class: 'botao__texto' }, texto));
  return botao;
}

function mostrarResposta(m, acoes) {
  const abrir = criarElemento('button', { class: 'botao botao--largo', type: 'button' });
  abrir.innerHTML = ICONE_RESPONDER;   // só o ícone fixo; o texto entra como texto
  abrir.append(criarElemento('span', { class: 'botao__texto' }, 'Responder solicitação'));

  const campo = criarElemento('textarea', { class: 'resposta__campo', id: 'resposta-texto', rows: '4', 'aria-describedby': 'resposta-ajuda resposta-situacao' });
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
  // RN-22 [U] 09/12/2026: depois de marcada, uma nova resposta à mesma solicitação começa por aqui (RN-09).
  const complementar = criarBotao('botao', 'button', ICONE_RESPONDER, 'Complementar resposta');
  complementar.hidden = true;
  // RN-22 [U] 09/12/2026: fecha a operação de resposta e volta a tela ao início (não é "Encerrar solicitação", que encerra a demanda).
  const encerrarResposta = criarBotao('botao botao--secundario', 'button', ICONE_MARCAR, 'Encerrar e voltar ao início');
  encerrarResposta.hidden = true;
  const formulario = criarElemento('form', { class: 'resposta__formulario', novalidate: '' },
    criarElemento('label', { class: 'resposta__rotulo', for: 'resposta-texto' }, 'Resposta'),
    // Texto para o usuário [U] 06/12/2026; Para e Assunto ficam numa linha pequena, só para conferência.
    criarElemento('p', { class: 'resposta__ajuda', id: 'resposta-ajuda' },
      'A resposta abre no e-mail da equipe de atendimento, em nova aba, para conferência e envio.'),
    montarConferencia(m),
    campo, situacao,
    criarElemento('div', { class: 'resposta__acoes' }, enviar, marcar, cancelar, complementar, encerrarResposta), informacao, trava, sucesso);
  formulario.hidden = true;

  // RN-22: resposta aberta = de "Responder via e-mail" até "Marcar como enviada" ou "Cancelar".
  // Aberta: o texto fica só para leitura e "Responder via e-mail" some [U] 09/12/2026. Fechada: o botão volta.
  const travarResposta = (aberta) => {
    enviar.hidden = aberta;
    campo.readOnly = aberta;
    marcar.hidden = !aberta;
    trava.hidden = !aberta;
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
    informacao.textContent = '';
    sucesso.textContent = 'Marcada como enviada só nesta tela. A marcação não foi gravada.';
    complementar.focus();
  });

  // Complementar: reabre o formulário para uma nova resposta, com o campo limpo (uma resposta aberta por vez, RN-22).
  complementar.addEventListener('click', () => {
    complementar.hidden = true;
    encerrarResposta.hidden = true;
    campo.value = '';
    avisar('', false);
    travarResposta(false);
    cancelar.hidden = false;
    campo.focus();
  });

  // Encerrar e voltar ao início [U] 09/12/2026: fecha a operação de resposta, sem recarregar e sem nova busca. Nada é gravado.
  // v8: o início é a lista. O item se fecha e o aviso aparece acima da lista; para atuar de novo, abrir um item.
  encerrarResposta.addEventListener('click', () => {
    fecharItem();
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

  acoes.append(criarElemento('section', { class: 'resposta', 'aria-label': 'Responder solicitação' }, abrir, formulario));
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

// Ícone de encerrar: caixa de arquivo, no mesmo traço do ícone de responder.
const ICONE_ENCERRAR = '<svg class="botao__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="5" rx="1"></rect><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9"></path><path d="M10 13h4"></path></svg>';

function mostrarEncerrar(m, acoes) {
  const abrir = criarElemento('button', { class: 'botao botao--largo botao--secundario', type: 'button' });
  abrir.innerHTML = ICONE_ENCERRAR;   // só o ícone fixo; o texto entra como texto
  abrir.append(criarElemento('span', { class: 'botao__texto' }, 'Encerrar solicitação'));
  const campo = criarElemento('textarea', { class: 'resposta__campo', id: 'encerrar-texto', rows: '4', maxlength: '500', 'aria-describedby': 'encerrar-ajuda encerrar-situacao' });
  const situacao = criarElemento('p', { class: 'resposta__situacao', id: 'encerrar-situacao', role: 'status' });
  const confirmar = criarBotao('botao', 'submit', ICONE_ENCERRAR, 'Confirmar encerramento');
  const textoConfirmar = confirmar.querySelector('.botao__texto');
  const cancelar = criarBotao('botao botao--secundario', 'button', ICONE_CANCELAR, 'Cancelar');
  const formulario = criarElemento('form', { class: 'resposta__formulario', novalidate: '' },
    criarElemento('label', { class: 'resposta__rotulo', for: 'encerrar-texto' }, 'Justificativa'),
    criarElemento('p', { class: 'resposta__ajuda', id: 'encerrar-ajuda' },
      'Explique por que a demanda está sendo encerrada (até 500 caracteres). A justificativa vai por e-mail para o solicitante. ' +
      'Depois de encerrada, a demanda não pode ser reaberta.'),
    campo, situacao, criarElemento('div', { class: 'resposta__acoes' }, confirmar, cancelar));
  formulario.hidden = true;

  const avisar = (texto) => {
    situacao.textContent = texto;
    situacao.classList.toggle('aviso', !!texto);
    if (texto) campo.setAttribute('aria-invalid', 'true'); else campo.removeAttribute('aria-invalid');
  };

  abrir.addEventListener('click', () => { abrir.hidden = true; formulario.hidden = false; campo.focus(); });
  cancelar.addEventListener('click', () => { campo.value = ''; avisar(''); formulario.hidden = true; abrir.hidden = false; abrir.focus(); });
  campo.addEventListener('input', () => { if (situacao.textContent) avisar(''); });

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const justificativa = campo.value.trim();
    if (!justificativa) {   // RN-16: sem justificativa, não encerra (E07)
      avisar('Escreva a justificativa antes de encerrar.');
      campo.focus();
      return;
    }
    confirmar.disabled = true;
    cancelar.disabled = true;
    textoConfirmar.textContent = 'Encerrando…';
    carregarEmails({ acao: 'encerrar', id: m.id, justificativa }).then((r) => {
      if (!respostaValida(r) && !(r && r.ok)) throw erroE04();
      if (r.erro) throw new Error(r.mensagem);
      buscarSolicitacao(r.exemplo ? 'Modo de exemplo: demanda encerrada só nesta tela. Nenhum e-mail foi enviado.'
        : r.ja_estava_encerrada ? 'Esta demanda já estava encerrada. Nada foi enviado de novo.'
        : 'Demanda encerrada. E-mail com a justificativa enviado ao solicitante.');
    }).catch((erro) => {
      const aviso = AVISOS_DO_LEITOR[erro.codigo];   // E01, E04: mesmo texto da busca
      avisar('Não foi possível encerrar agora. ' + (aviso ? aviso.principal + ' ' + aviso.detalhe : erro.message + (erro.detalhe ? ' ' + erro.detalhe : '')));
      confirmar.disabled = false;
      cancelar.disabled = false;
      textoConfirmar.textContent = 'Confirmar encerramento';
    });
  });

  acoes.append(criarElemento('section', { class: 'resposta', 'aria-label': 'Encerrar solicitação' }, abrir, formulario));
}

// Avisos da tela (catálogo de erros): linha principal para o usuário + linha pequena com o detalhe.
// E01, E02 e E04 nascem na tela [U] 08/12/2026; E03 vem do leitor.
// Código do leitor sem texto aqui = mostra a mensagem do leitor (o leitor não precisa de nova versão para o texto mudar).
const AVISOS_DO_LEITOR = {
  E01: { principal: 'A busca não obteve resposta.', detalhe: 'O leitor não respondeu em 20 segundos.' },
  E02: { principal: 'A busca não está configurada.', detalhe: 'Link do leitor não informado. A tela exibe solicitações de exemplo.' },
  E04: { principal: 'A busca retornou um dado inválido.', detalhe: 'A resposta do leitor não pôde ser lida.' },
  E03: {
    principal: 'Nenhuma solicitação identificada: o sistema ainda não tem critérios para reconhecer e-mails de solicitação.',
    detalhe: 'A busca ainda não tem palavras-chave. Peça ao responsável pelo sistema para cadastrar pelo menos uma.'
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

/* ---------- Lista de solicitações (versão 8: RN-25, RF-23 a RF-25) ---------- */
// Estado da lista, só na memória da página (nada é gravado): itens devolvidos pelo leitor, quantos estão
// exibidos e qual está aberto. Um item aberto por vez: abrir outro fecha o atual e descarta a resposta não marcada.
const lista = { itens: [], exibidos: 0, abertoId: null, elementos: new Map() };

// RF-23: estado do item, em uma ou duas palavras, com a mesma chave da faixa do detalhe.
const ESTADOS_ITEM = {
  recebida: 'Resposta pendente', sem: 'Aguardando confirmação', sim: 'Entrega validada',
  nao: 'Entrega contestada', encerrada: 'Encerrada'
};
const ICONE_ABRIR = '<svg class="item__seta" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"></path></svg>';
const ICONE_MAIS = '<svg class="botao__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"></path></svg>';

const textoContagem = () => 'Exibindo ' + lista.exibidos + ' de ' + lista.itens.length +
  (lista.itens.length === 1 ? ' solicitação.' : ' solicitações.');

// RF-23: um item = número de registro │ data e hora, estado, assunto e CAU. O item inteiro é o botão que abre o detalhe.
function montarItem(m, indice) {
  const numeros = numerosCau(m);
  const chave = chaveSituacao(m);
  const botao = criarElemento('button', { class: 'item', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'detalhe-' + indice },
    criarElemento('span', { class: 'item__topo' },
      criarElemento('span', { class: 'registro registro--item' },
        criarElemento('span', { class: 'registro__numero' + (m.registro ? '' : ' registro__numero--pendente') }, m.registro || 'Registro não gerado'),
        criarElemento('time', { class: 'registro__recebida', datetime: m.data }, formatarRecebimento(m.data))),
      criarElemento('span', { class: 'item__estado item__estado--' + chave }, ESTADOS_ITEM[chave])),
    criarElemento('span', { class: 'item__assunto' }, m.assunto || '(sem assunto)'),
    criarElemento('span', { class: 'item__cau' + (numeros.length ? '' : ' item__cau--pendente') },
      numeros.length ? 'CAU: ' + numeros.join(', ') : 'CAU: número não recebido'));
  botao.insertAdjacentHTML('beforeend', ICONE_ABRIR);   // só o ícone fixo
  const detalhe = criarElemento('div', { class: 'item__detalhe', id: 'detalhe-' + indice });
  detalhe.hidden = true;
  botao.addEventListener('click', () => {
    if (lista.abertoId === m.id) { fecharItem(); botao.focus(); } else abrirItem(m.id);
  });
  const li = criarElemento('li', { class: 'lista__item' }, botao, detalhe);
  lista.elementos.set(m.id, { li, botao, detalhe, m });
  return li;
}

// RF-24: abrir mostra, no lugar, a faixa, o cartão e os botões de hoje. avisoFinal = sucesso do encerramento.
function abrirItem(id, avisoFinal) {
  fecharItem();
  const el = lista.elementos.get(id);
  if (!el) return;
  if (el.fechando) limparItem(el);   // reaberto no meio do fade de saída
  limparAvisoDaLista();
  const acoes = criarElemento('div', { class: 'acoes' });
  // [U] 17/12: fechar em destaque no topo do item aberto (clicar no item continua alternando).
  // "Fechar detalhes", e não "Fechar solicitação", para não confundir com "Encerrar solicitação" (que encerra a demanda).
  const fechar = criarBotao('botao item__fechar', 'button', ICONE_CANCELAR, 'Fechar detalhes');
  fechar.addEventListener('click', () => { fecharItem(); el.botao.focus(); });
  el.detalhe.append(criarElemento('div', { class: 'item__barra' }, fechar));
  mostrarSolicitacao(el.m, el.detalhe);
  if (!estaEncerrada(el.m)) {   // encerrada não muda mais: sem responder e sem encerrar (RN-16)
    mostrarResposta(el.m, acoes);
    mostrarEncerrar(el.m, acoes);
  }
  if (typeof avisoFinal === 'string') acoes.append(criarElemento('section', { class: 'resposta resposta--aviso' },
    criarElemento('p', { class: 'resposta__sucesso', role: 'status' }, avisoFinal)));
  if (acoes.childElementCount) el.detalhe.append(acoes);
  el.detalhe.hidden = false;
  el.botao.setAttribute('aria-expanded', 'true');
  el.li.classList.add('lista__item--aberto');
  lista.abertoId = id;
}

// [U] 17/12: fade de saída. O item já conta como fechado na hora; o detalhe encolhe e some em 320 ms e só depois é apagado.
// Com "reduzir movimento" ligado no sistema, fecha na hora.
const TEMPO_FECHAR_MS = 320;   // [U] 17/12: refino, saída mais lenta que a entrada (200 ms)
const reduzirMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function limparItem(el) {
  clearTimeout(el.fechando);
  el.fechando = null;
  el.detalhe.replaceChildren();
  el.detalhe.hidden = true;
  el.detalhe.style.height = '';
  el.li.classList.remove('lista__item--aberto', 'lista__item--fechando');
}

function fecharItem() {
  const el = lista.elementos.get(lista.abertoId);
  lista.abertoId = null;
  if (!el) return;
  el.botao.setAttribute('aria-expanded', 'false');
  if (reduzirMovimento()) { limparItem(el); return; }
  el.detalhe.style.height = el.detalhe.scrollHeight + 'px';
  void el.detalhe.offsetHeight;   // fixa a altura atual antes de encolher
  el.li.classList.add('lista__item--fechando');
  el.detalhe.style.height = '0px';
  el.fechando = setTimeout(() => limparItem(el), TEMPO_FECHAR_MS);
}

// Aviso acima da lista (ex.: "Resposta encerrada."). Some quando outro item é aberto.
function avisarNaLista(principal, detalhe) {
  const area = raiz.querySelector('.lista__aviso');
  if (!area) return;
  area.replaceChildren(criarElemento('p', { class: 'aviso__principal' }, principal), criarElemento('p', { class: 'aviso__detalhe' }, detalhe));
  area.hidden = false;
  area.focus();
}
function limparAvisoDaLista() {
  const area = raiz.querySelector('.lista__aviso');
  if (area) { area.replaceChildren(); area.hidden = true; }
}

// RF-25: "Mostrar mais N", embaixo da lista, acrescenta os próximos itens sem fechar o que está aberto. Some no fim.
function mostrarMais(ol, contagem, botaoMais) {
  const inicio = lista.exibidos;
  lista.exibidos = Math.min(lista.itens.length, inicio + TAMANHO_PAGINA);
  lista.itens.slice(inicio, lista.exibidos).forEach((m, i) => ol.append(montarItem(m, inicio + i)));
  contagem.textContent = textoContagem();
  const restantes = lista.itens.length - lista.exibidos;
  botaoMais.hidden = restantes <= 0;
  botaoMais.querySelector('.botao__texto').textContent = 'Mostrar mais ' + Math.min(TAMANHO_PAGINA, restantes);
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
    if (el) el.botao.focus();   // o foco vai para o primeiro item novo
  });
  raiz.append(criarElemento('section', { class: 'lista', 'aria-label': 'Solicitações' },
    // [U] 17/12: sem a seção de título; o título fica só para leitor de tela e a contagem desce para junto do "Mostrar mais".
    criarElemento('h1', { class: 'lista__titulo' }, 'Solicitações'), aviso, ol, contagem, botaoMais));
  do mostrarMais(ol, contagem, botaoMais); while (lista.exibidos < Math.min(exibidosAntes || 0, lista.itens.length));
}

// Busca de novo no leitor sem recarregar a página (RF-08). Também faz a primeira carga.
// Versão 4: avisoFinal (opcional) = mensagem de sucesso mostrada depois da nova busca (ex.: encerramento).
// Versão 8: refaz a lista; mantém quantos itens estavam exibidos e reabre o item que estava aberto, se ele ainda vier.
function buscarSolicitacao(avisoFinal) {
  const abertoAntes = lista.abertoId;
  const exibidosAntes = lista.exibidos;
  botaoBuscar.disabled = true;
  textoBuscar.textContent = 'Buscando…';
  raiz.setAttribute('aria-busy', 'true');
  carregarEmails().then((dados) => {
    if (!respostaValida(dados)) throw erroE04();
    raiz.replaceChildren();   // nova busca fecha a resposta e descarta o texto (RF-09)
    lista.abertoId = null;
    if (!leitorConfigurado()) mostrarAvisoDoLeitor({ erro: 'E02' });   // E02: avisa e segue com o exemplo
    if (dados.erro) {   // erro avisado pelo leitor (ex.: E03): aviso do catálogo, sem prefixo
      mostrarAvisoDoLeitor(dados);
      return;
    }
    if (!dados.itens.length) { mostrarVazio(); return; }
    mostrarLista(dados.itens, exibidosAntes);
    if (abertoAntes && lista.elementos.has(abertoAntes)) abrirItem(abertoAntes, avisoFinal);
  }).catch((erro) => {
    raiz.replaceChildren();
    lista.abertoId = null;
    mostrarErro(erro);
  }).finally(() => {
    raiz.removeAttribute('aria-busy');
    botaoBuscar.disabled = false;
    textoBuscar.textContent = TEXTO_BUSCAR;
  });
}

botaoBuscar.addEventListener('click', () => buscarSolicitacao());
buscarSolicitacao();
