/* ÓRBITA · tela de Solicitação (o e-mail recebido).
   Lê o e-mail mais recente pelo leitor (Apps Script) ou, sem endereço em config.js, usa um exemplo fictício.
   Nada é gravado. Todo texto de e-mail entra na página como TEXTO, nunca como HTML. */
'use strict';

const EXEMPLO = {
  itens: [{
    assunto: 'Material e divulgação — Encontro XYZ',
    de_nome: 'Solicitante Exemplo', de_email: 'solicitante@example.com',
    para: 'Caixa de Comunicação <comunicacao@example.com>',
    data: '2026-10-28T09:18:00-03:00',
    corpo: 'Olá, pessoal.\n\nEstamos organizando a participação do Departamento Exemplo no Encontro XYZ e precisamos do apoio da Comunicação para preparar o material que será apresentado.\n\nPrecisamos da diagramação do documento e das peças de divulgação para as redes. A publicação deve sair cerca de uma semana antes do encontro, marcado para 12 de novembro.\n\nObrigada pelo apoio.\nSolicitante Exemplo'
  }]
};

// JSONP: o leitor devolve "função(dados)"; funciona também com a página aberta por duplo clique.
function carregarEmails() {
  const url = (window.ORBITA_CONFIG || {}).leitorUrl;
  if (!url) return Promise.resolve(EXEMPLO);
  return new Promise((ok, erro) => {
    const nome = 'orbita_cb_' + Date.now();
    const s = document.createElement('script');
    const fim = () => { clearTimeout(t); delete window[nome]; s.remove(); };
    const t = setTimeout(() => { fim(); erro(new Error('O leitor não respondeu em 20 segundos.')); }, 20000);
    window[nome] = (dados) => { fim(); ok(dados); };
    s.onerror = () => { fim(); erro(new Error('Não consegui abrir o endereço do leitor.')); };
    s.src = url + (url.includes('?') ? '&' : '?') + 'callback=' + nome;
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

function mostrarVazio() {
  raiz.append(criarElemento('p', { class: 'vazio' }, 'Nenhum e-mail recebido.'));
}

function mostrarSolicitacao(m) {
  raiz.append(criarElemento('article', { class: 'cartao solicitacao' },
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

function mostrarErro(erro) {
  raiz.append(criarElemento('p', { class: 'aviso' }, 'Não foi possível ler os e-mails agora. ' + erro.message));
}

// Busca de novo no leitor sem recarregar a página (RF-08). Também faz a primeira carga.
function buscarSolicitacao() {
  botaoBuscar.disabled = true;
  textoBuscar.textContent = 'Buscando…';
  raiz.setAttribute('aria-busy', 'true');
  carregarEmails().then((dados) => {
    raiz.replaceChildren();
    if (dados.erro) {   // erro avisado pelo leitor (ex.: E03): mostra só a mensagem dele, sem prefixo
      raiz.append(criarElemento('p', { class: 'aviso' }, dados.mensagem));
      return;
    }
    const maisRecente = dados.itens[0];
    if (maisRecente) mostrarSolicitacao(maisRecente); else mostrarVazio();
  }).catch((erro) => {
    raiz.replaceChildren();
    mostrarErro(erro);
  }).finally(() => {
    raiz.removeAttribute('aria-busy');
    botaoBuscar.disabled = false;
    textoBuscar.textContent = 'Buscar solicitação';
  });
}

botaoBuscar.addEventListener('click', buscarSolicitacao);
buscarSolicitacao();
