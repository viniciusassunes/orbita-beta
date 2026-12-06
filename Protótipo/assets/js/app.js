/* ÓRBITA · tela de Solicitação (o e-mail recebido), resposta rústica (versão 2), confirmação de entrega (versão 3)
   e encerramento da demanda (versão 4: faixa "Demanda encerrada." e botão "Encerrar demanda" com justificativa).
   Lê o e-mail mais recente pelo leitor (Apps Script) ou, sem endereço em config.js, usa um exemplo fictício.
   A resposta não é enviada pelo Órbita: abre a tela de escrever do Gmail já preenchida, e a pessoa envia por lá.
   Nada é gravado. Todo texto de e-mail entra na página como TEXTO, nunca como HTML. */
'use strict';

const EXEMPLO = {
  itens: [{
    id: 'exemplo', entrega: null, entrega_em: null,
    estado: 'aberta', encerrada_em: null, encerrada_por: null, justificativa: null,
    assunto: 'Pedido de reunião de alinhamento — material de divulgação',
    de_nome: 'Solicitante Exemplo', de_email: 'solicitante@example.com',
    para: 'Equipe de atendimento <atendimento@example.com>',
    data: '2026-10-28T09:18:00-03:00',
    corpo: 'Olá, equipe.\n\nGostaria de marcar uma reunião de alinhamento para preparar o material de divulgação do próximo evento.\n\nPrecisamos da diagramação do documento e das peças para as redes. A publicação deve sair cerca de uma semana antes do evento.\n\nAgradeço o apoio.\nSolicitante Exemplo'
  }]
};

// JSONP: o leitor devolve "função(dados)"; funciona também com a página aberta por duplo clique.
// Versão 4: parametros (opcional) vai na chamada; ex.: { acao: 'encerrar', id, justificativa }.
function carregarEmails(parametros) {
  const url = (window.ORBITA_CONFIG || {}).leitorUrl;
  if (!url) return Promise.resolve(parametros ? encerrarExemplo(parametros) : EXEMPLO);
  return new Promise((ok, erro) => {
    const nome = 'orbita_cb_' + Date.now();
    const s = document.createElement('script');
    const fim = () => { clearTimeout(t); delete window[nome]; s.remove(); };
    const t = setTimeout(() => { fim(); erro(new Error('O leitor não respondeu em 20 segundos.')); }, 20000);
    window[nome] = (dados) => { fim(); ok(dados); };
    s.onerror = () => { fim(); erro(new Error('Não consegui abrir o endereço do leitor.')); };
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
  raiz.append(criarElemento('p', { class: 'vazio' }, 'Nenhuma solicitação encontrada.'));
}

function mostrarSolicitacao(m) {
  raiz.append(montarEntrega(m), criarElemento('article', { class: 'cartao solicitacao' },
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

/* ---------- Confirmação de entrega (versão 3: RF-12 a RF-14, RN-10 a RN-12) ---------- */

// Ícones da faixa de entrega: pessoa + sinal (relógio = aguardando, check = validada, x = contestada).
// Desenho base: ícone "pessoa com relógio" enviado pelo dono do projeto; check e x seguem o mesmo traço.
const ICONES_ENTREGA = {
  sem: '<svg class="entrega__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor"><path d="m9 10c-2.757 0-5-2.243-5-5s2.243-5 5-5 5 2.243 5 5-2.243 5-5 5zm0-9c-2.206 0-4 1.794-4 4s1.794 4 4 4 4-1.794 4-4-1.794-4-4-4z"></path><path d="m9.08 21h-8.58c-.276 0-.5-.224-.5-.5v-4c0-2.481 2.019-4.5 4.5-4.5h5.76c.276 0 .5.224.5.5s-.224.5-.5.5h-5.76c-1.93 0-3.5 1.57-3.5 3.5v3.5h8.08c.276 0 .5.224.5.5s-.224.5-.5.5z"></path><path d="m17.5 24c-3.584 0-6.5-2.916-6.5-6.5s2.916-6.5 6.5-6.5 6.5 2.916 6.5 6.5-2.916 6.5-6.5 6.5zm0-12c-3.032 0-5.5 2.468-5.5 5.5s2.468 5.5 5.5 5.5 5.5-2.468 5.5-5.5-2.468-5.5-5.5-5.5z"></path><path d="m19.5 20c-.128 0-.256-.049-.354-.146l-2-2c-.093-.094-.146-.221-.146-.354v-3c0-.276.224-.5.5-.5s.5.224.5.5v2.793l1.854 1.854c.195.195.195.512 0 .707-.098.097-.226.146-.354.146z"></path></svg>',
  sim: '<svg class="entrega__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor"><path d="m9 10c-2.757 0-5-2.243-5-5s2.243-5 5-5 5 2.243 5 5-2.243 5-5 5zm0-9c-2.206 0-4 1.794-4 4s1.794 4 4 4 4-1.794 4-4-1.794-4-4-4z"></path><path d="m9.08 21h-8.58c-.276 0-.5-.224-.5-.5v-4c0-2.481 2.019-4.5 4.5-4.5h5.76c.276 0 .5.224.5.5s-.224.5-.5.5h-5.76c-1.93 0-3.5 1.57-3.5 3.5v3.5h8.08c.276 0 .5.224.5.5s-.224.5-.5.5z"></path><path d="m17.5 24c-3.584 0-6.5-2.916-6.5-6.5s2.916-6.5 6.5-6.5 6.5 2.916 6.5 6.5-2.916 6.5-6.5 6.5zm0-12c-3.032 0-5.5 2.468-5.5 5.5s2.468 5.5 5.5 5.5 5.5-2.468 5.5-5.5-2.468-5.5-5.5-5.5z"></path><path d="M14.8 17.7l1.8 1.8 3.6-3.8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
  nao: '<svg class="entrega__icone" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor"><path d="m9 10c-2.757 0-5-2.243-5-5s2.243-5 5-5 5 2.243 5 5-2.243 5-5 5zm0-9c-2.206 0-4 1.794-4 4s1.794 4 4 4 4-1.794 4-4-1.794-4-4-4z"></path><path d="m9.08 21h-8.58c-.276 0-.5-.224-.5-.5v-4c0-2.481 2.019-4.5 4.5-4.5h5.76c.276 0 .5.224.5.5s-.224.5-.5.5h-5.76c-1.93 0-3.5 1.57-3.5 3.5v3.5h8.08c.276 0 .5.224.5.5s-.224.5-.5.5z"></path><path d="m17.5 24c-3.584 0-6.5-2.916-6.5-6.5s2.916-6.5 6.5-6.5 6.5 2.916 6.5 6.5-2.916 6.5-6.5 6.5zm0-12c-3.032 0-5.5 2.468-5.5 5.5s2.468 5.5 5.5 5.5 5.5-2.468 5.5-5.5-2.468-5.5-5.5-5.5z"></path><path d="M15.5 15.5l4 4M19.5 15.5l-4 4" fill="none" stroke="currentColor" stroke-linecap="round"></path></svg>'
};

// RF-14: situação da entrega, dita pelo solicitante, numa faixa acima do cartão. Ícone + linha principal + linha pequena.
const SITUACOES_ENTREGA = {
  sim: { principal: 'Entrega validada pelo solicitante.', detalhe: (data) => 'Validada em ' + data + '.' },
  nao: { principal: 'O solicitante contestou a entrega.', detalhe: (data) => 'Contestada em ' + data + '.' },
  // Antes de a equipe responder [U] 06/12/2026: só a chegada, com data e hora da solicitação.
  recebida: { principal: 'Última solicitação recebida.', detalhe: (data, m) => 'Recebida em ' + formatarData(m.data) + '.' },
  sem: { principal: 'Aguardando a confirmação do solicitante.', detalhe: () => 'Depois que a resposta é enviada, cabe ao solicitante validar ou contestar a entrega.' },
  // Versão 4 (RF-18): encerrada vale acima de tudo. Mesmo verde da entrega validada: as duas são sucesso.
  encerrada: { principal: 'Demanda encerrada.', detalhe: (data, m) => m.encerrada_por === 'equipe'
    ? 'Encerrada pela equipe em ' + data + '. Justificativa: ' + (m.justificativa || '')
    : 'Encerrada em ' + data + ', depois que o solicitante validou a entrega.' }
};

const estaEncerrada = (m) => m.estado === 'encerrada';

function montarEntrega(m) {
  const chave = estaEncerrada(m) ? 'encerrada'
    : (m.entrega === 'sim' || m.entrega === 'nao') ? m.entrega
    : m.resposta_enviada_em ? 'sem' : 'recebida';
  const situacao = SITUACOES_ENTREGA[chave];
  const quando = estaEncerrada(m) ? m.encerrada_em : m.entrega_em;
  const faixa = criarElemento('div', { class: 'entrega entrega--' + chave });
  faixa.innerHTML = ICONES_ENTREGA[chave === 'encerrada' ? 'sim' : chave === 'recebida' ? 'sem' : chave];   // só o ícone fixo; o texto entra como texto
  faixa.append(criarElemento('div', { class: 'entrega__texto' },
    criarElemento('p', { class: 'entrega__principal' }, situacao.principal),
    criarElemento('p', { class: 'entrega__detalhe' }, situacao.detalhe(quando ? formatarData(quando) : '', m))));
  return faixa;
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
  const sucesso = criarElemento('p', { class: 'resposta__sucesso', role: 'status' });   // sucesso de verdade: marcada como respondida (RF-11)
  const enviar = criarBotao('botao', 'submit', ICONE_ENVIAR, 'Responder via e-mail');
  const marcar = criarBotao('botao', 'button', ICONE_MARCAR, 'Marcar como respondida');
  marcar.hidden = true;   // só aparece depois de abrir o e-mail
  const cancelar = criarBotao('botao botao--secundario', 'button', ICONE_CANCELAR, 'Cancelar');
  const formulario = criarElemento('form', { class: 'resposta__formulario', novalidate: '' },
    criarElemento('label', { class: 'resposta__rotulo', for: 'resposta-texto' }, 'Resposta'),
    // Texto para o usuário [U] 06/12/2026; Para e Assunto ficam numa linha pequena, só para conferência.
    criarElemento('p', { class: 'resposta__ajuda', id: 'resposta-ajuda' },
      'Escreva sua resposta abaixo. A resposta será enviada pela sua caixa de e-mail.'),
    montarConferencia(m),
    campo, situacao,
    criarElemento('div', { class: 'resposta__acoes' }, enviar, marcar, cancelar), informacao, sucesso);
  formulario.hidden = true;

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

  // RF-11: só um retorno visual. Não grava nada e não impede responder de novo.
  marcar.addEventListener('click', () => {
    informacao.textContent = '';
    sucesso.textContent = 'Solicitação marcada como respondida.';
  });

  cancelar.addEventListener('click', () => {   // fecha a caixa e limpa o texto
    campo.value = '';
    avisar('', false);
    marcar.hidden = true;
    formulario.hidden = true;
    abrir.hidden = false;
    abrir.focus();
  });

  campo.addEventListener('input', () => { if (situacao.textContent || informacao.textContent || sucesso.textContent) avisar('', false); });

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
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
    avisar('A resposta foi aberta numa nova aba do e-mail. Confira e envie por lá.', false);
    marcar.hidden = false;
  });

  areaResposta.append(criarElemento('section', { class: 'resposta', 'aria-label': 'Responder solicitação' }, abrir, formulario));
}

/* ---------- Encerrar demanda (versão 4: RF-16, RN-16) ---------- */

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
  abrir.append(criarElemento('span', { class: 'botao__texto' }, 'Encerrar demanda'));
  const campo = criarElemento('textarea', { class: 'resposta__campo', id: 'encerrar-texto', rows: '4', maxlength: '500', 'aria-describedby': 'encerrar-ajuda encerrar-situacao' });
  const situacao = criarElemento('p', { class: 'resposta__situacao', id: 'encerrar-situacao', role: 'status' });
  const confirmar = criarBotao('botao', 'submit', ICONE_ENCERRAR, 'Confirmar encerramento');
  const textoConfirmar = confirmar.querySelector('.botao__texto');
  const cancelar = criarBotao('botao botao--secundario', 'button', ICONE_CANCELAR, 'Cancelar');
  const formulario = criarElemento('form', { class: 'resposta__formulario', novalidate: '' },
    criarElemento('label', { class: 'resposta__rotulo', for: 'encerrar-texto' }, 'Justificativa do encerramento'),
    criarElemento('p', { class: 'resposta__ajuda', id: 'encerrar-ajuda' },
      'Obrigatória, até 500 caracteres. Encerrar é definitivo: a demanda não muda mais. ' +
      'O solicitante recebe o e-mail de encerramento com a justificativa, com cópia para a caixa.'),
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
      if (r.erro) throw new Error(r.mensagem);
      buscarSolicitacao(r.exemplo ? 'Modo de exemplo: demanda encerrada só nesta tela. Nenhum e-mail foi enviado.'
        : r.ja_estava_encerrada ? 'Esta demanda já estava encerrada. Nada foi enviado de novo.'
        : 'Demanda encerrada. O e-mail de encerramento foi enviado ao solicitante.');
    }).catch((erro) => {
      avisar('Não foi possível encerrar agora. ' + erro.message);
      confirmar.disabled = false;
      cancelar.disabled = false;
      textoConfirmar.textContent = 'Confirmar encerramento';
    });
  });

  areaResposta.append(criarElemento('section', { class: 'resposta', 'aria-label': 'Encerrar demanda' }, abrir, formulario));
}

// Avisos da tela para os erros devolvidos pelo leitor: linha principal para o usuário + linha pequena técnica.
// Código sem texto aqui = mostra a mensagem do leitor (o leitor não precisa de nova versão para o texto mudar).
const AVISOS_DO_LEITOR = {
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
  raiz.append(criarElemento('p', { class: 'aviso' }, 'Não foi possível ler os e-mails agora. ' + erro.message));
}

// Busca de novo no leitor sem recarregar a página (RF-08). Também faz a primeira carga.
// Versão 4: avisoFinal (opcional) = mensagem de sucesso mostrada depois da nova busca (ex.: encerramento).
function buscarSolicitacao(avisoFinal) {
  botaoBuscar.disabled = true;
  textoBuscar.textContent = 'Buscando…';
  raiz.setAttribute('aria-busy', 'true');
  carregarEmails().then((dados) => {
    raiz.replaceChildren();
    areaResposta.replaceChildren();   // nova busca fecha a resposta e descarta o texto (RF-09)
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
