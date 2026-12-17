/* ÓRBITA · tela de Solicitação (o e-mail recebido), resposta rústica (versão 2), confirmação de entrega (versão 3)
   e encerramento da demanda (versão 4: faixa "Demanda encerrada." e botão "Encerrar solicitação" com justificativa).
   Lê o e-mail mais recente pelo leitor (Apps Script) ou, sem endereço em config.js, usa um exemplo fictício.
   A resposta não é enviada pelo Órbita: abre a tela de escrever do Gmail já preenchida, e a pessoa envia por lá.
   Avisos E01, E02 e E04 (tela, 08/12/2026) seguem o padrão do E03: frase principal + linha de detalhe.
   RN-22 (09/12/2026): uma resposta aberta por vez; a demanda continua aceitando respostas em sequência (RN-09).
   Versão 7 (17/12/2026): linha de registro no cartão, "Registro COM26121 · Recebida em dd/mm hh:mm" (RF-22).
   A tela não grava nada: quem grava o registro é o leitor. Todo texto de e-mail entra na página como TEXTO, nunca como HTML. */
'use strict';

const EXEMPLO = {
  itens: [{
    id: 'exemplo', registro: 'COM26101', entrega: null, entrega_em: null, cau: ['12345'], cau_em: '2026-10-28T10:02:00-03:00',
    estado: 'aberta', encerrada_em: null, encerrada_por: null, justificativa: null,
    assunto: 'Pedido de reunião de alinhamento — material de divulgação',
    de_nome: 'Solicitante Exemplo', de_email: 'solicitante@example.com',
    para: 'Equipe de atendimento <atendimento@example.com>',
    data: '2026-10-28T09:18:00-03:00',
    corpo: 'Olá, equipe.\n\nGostaria de marcar uma reunião de alinhamento para preparar o material de divulgação do próximo evento.\n\nPrecisamos da diagramação do documento e das peças para as redes. A publicação deve sair cerca de uma semana antes do evento.\n\nAgradeço o apoio.\nSolicitante Exemplo'
  }]
};
// Modo de exemplo: solicitacao.html?exemplo=validada mostra a faixa validada (só para ver o visual; com leitor, não vale).
if (new URLSearchParams(location.search).get('exemplo') === 'validada') {
  Object.assign(EXEMPLO.itens[0], { entrega: 'sim', entrega_em: '2026-10-29T14:30:00-03:00', resposta_enviada_em: '2026-10-28T11:00:00-03:00' });
}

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
const areaResposta = document.getElementById('resposta');
const botaoBuscar = document.getElementById('buscar');
const textoBuscar = botaoBuscar.querySelector('.botao__texto');

function mostrarVazio() {
  raiz.append(criarElemento('div', { class: 'vazio' },
    criarElemento('p', { class: 'aviso__principal' }, 'Nenhuma solicitação encontrada.'),
    criarElemento('p', { class: 'aviso__detalhe' }, 'Nenhum e-mail da caixa tem palavra-chave cadastrada.')));
}

function mostrarSolicitacao(m) {
  raiz.append(montarEntrega(m), criarElemento('article', { class: 'cartao solicitacao' },
    montarVinculos(m),   // v5 [U]: número da CAU no topo do cartão, antes do rótulo
    montarRegistro(m),   // v7: número de registro e data de recebimento
    criarElemento('p', { class: 'solicitacao__rotulo' }, 'Solicitação'),
    criarElemento('h1', { class: 'solicitacao__titulo' }, m.assunto || '(sem assunto)'),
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
  recebida: { principal: 'Solicitação recebida. Resposta pendente.', detalhe: (data, m) => 'Recebida em ' + formatarData(m.data) + '. A equipe ainda não respondeu.' },
  sem: { principal: 'Aguardando a confirmação do solicitante.', detalhe: (data, m) => 'Resposta enviada em ' + formatarData(m.resposta_enviada_em) + '. Falta o solicitante dizer se a demanda foi entregue.' },
  sim: { principal: 'Entrega validada pelo solicitante.', detalhe: (data) => 'Validada em ' + data + '.',
    pendencia: 'Encerramento pendente.' },   // [U] 16/12/2026: segundo alerta, dentro da faixa (o encerramento roda à mão)
  nao: { principal: 'O solicitante contestou a entrega.', detalhe: (data) => 'Contestada em ' + data + '. Responda de novo ou encerre a demanda.' },
  // Versão 4 (RF-18): encerrada vale acima de tudo. Azul-escuro da marca [U] 06/12/2026 (substitui "mesmo verde da validada").
  encerrada: { principal: 'Demanda encerrada.', detalhe: (data, m) => m.encerrada_por === 'equipe'
    ? 'Encerrada pela equipe em ' + data + '. Justificativa: ' + (m.justificativa || '')
    : 'Encerrada em ' + data + ', depois que o solicitante confirmou a entrega.' }
};

const estaEncerrada = (m) => m.estado === 'encerrada';

function montarEntrega(m) {
  const chave = estaEncerrada(m) ? 'encerrada'
    : (m.entrega === 'sim' || m.entrega === 'nao') ? m.entrega
    : m.resposta_enviada_em ? 'sem' : 'recebida';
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

function mostrarResposta(m) {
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
      'A resposta abre no e-mail da equipe, numa nova aba, para conferir e enviar.'),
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

  // Encerrar e voltar ao início [U] 09/12/2026: a tela de Solicitação volta ao estado inicial, sem solicitação e sem resposta,
  // sem recarregar e sem nova busca. Só o aviso diz o que aconteceu; para atuar de novo, "Buscar solicitação". Nada é gravado.
  encerrarResposta.addEventListener('click', () => {
    raiz.replaceChildren(criarElemento('div', { class: 'vazio', role: 'status' },
      criarElemento('p', { class: 'aviso__principal' }, 'Resposta encerrada. A resposta não foi gravada.'),
      criarElemento('p', { class: 'aviso__detalhe' }, 'Para atuar de novo, clique em "Buscar solicitação".')));
    areaResposta.replaceChildren();
    botaoBuscar.focus();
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

  areaResposta.append(criarElemento('section', { class: 'resposta', 'aria-label': 'Responder solicitação' }, abrir, formulario));
}

/* ---------- Encerrar solicitação (versão 4: RF-16, RN-16) ---------- */

// Modo de exemplo (sem leitor): simula o encerramento na própria tela; nada sai.
function encerrarExemplo(parametros) {
  const item = EXEMPLO.itens[0];
  if (!parametros.justificativa.trim()) return { erro: 'E07', mensagem: 'Escreva a justificativa antes de encerrar.' };
  const ja = estaEncerrada(item);
  if (!ja) Object.assign(item, { estado: 'encerrada', encerrada_em: new Date().toISOString(), encerrada_por: 'equipe', justificativa: parametros.justificativa.trim() });
  return { ok: true, ja_estava_encerrada: ja, exemplo: true };
}

// Ícone de encerrar: caixa de arquivo, no mesmo traço do ícone de responder.
const ICONE_ENCERRAR = '<svg class="botao__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="5" rx="1"></rect><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9"></path><path d="M10 13h4"></path></svg>';

function mostrarEncerrar(m) {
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

  areaResposta.append(criarElemento('section', { class: 'resposta', 'aria-label': 'Encerrar solicitação' }, abrir, formulario));
}

// Avisos da tela (catálogo de erros): linha principal para o usuário + linha pequena com o detalhe.
// E01, E02 e E04 nascem na tela [U] 08/12/2026; E03 vem do leitor.
// Código do leitor sem texto aqui = mostra a mensagem do leitor (o leitor não precisa de nova versão para o texto mudar).
const AVISOS_DO_LEITOR = {
  E01: { principal: 'A busca não obteve resposta.', detalhe: 'O leitor não respondeu em 20 segundos.' },
  E02: { principal: 'A busca não está configurada.', detalhe: 'Link do leitor não informado. A tela exibe uma solicitação de exemplo.' },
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

// Busca de novo no leitor sem recarregar a página (RF-08). Também faz a primeira carga.
// Versão 4: avisoFinal (opcional) = mensagem de sucesso mostrada depois da nova busca (ex.: encerramento).
function buscarSolicitacao(avisoFinal) {
  botaoBuscar.disabled = true;
  textoBuscar.textContent = 'Buscando…';
  raiz.setAttribute('aria-busy', 'true');
  carregarEmails().then((dados) => {
    if (!respostaValida(dados)) throw erroE04();
    raiz.replaceChildren();
    areaResposta.replaceChildren();   // nova busca fecha a resposta e descarta o texto (RF-09)
    if (!leitorConfigurado()) mostrarAvisoDoLeitor({ erro: 'E02' });   // E02: avisa e segue com o exemplo
    if (dados.erro) {   // erro avisado pelo leitor (ex.: E03): aviso do catálogo, sem prefixo
      mostrarAvisoDoLeitor(dados);
      return;
    }
    const maisRecente = dados.itens[0];
    if (maisRecente) {
      mostrarSolicitacao(maisRecente);
      if (!estaEncerrada(maisRecente)) {   // encerrada não muda mais: sem responder e sem encerrar (RN-16)
        mostrarResposta(maisRecente);   // sem e-mail na tela, a seção de resposta não aparece (RF-09)
        mostrarEncerrar(maisRecente);
      }
      if (typeof avisoFinal === 'string') areaResposta.append(criarElemento('section', { class: 'resposta resposta--aviso' },
        criarElemento('p', { class: 'resposta__sucesso', role: 'status' }, avisoFinal)));
    } else {
      mostrarVazio();
    }
  }).catch((erro) => {
    raiz.replaceChildren();
    areaResposta.replaceChildren();
    mostrarErro(erro);
  }).finally(() => {
    raiz.removeAttribute('aria-busy');
    botaoBuscar.disabled = false;
    textoBuscar.textContent = 'Buscar solicitação';
  });
}

botaoBuscar.addEventListener('click', () => buscarSolicitacao());
buscarSolicitacao();
