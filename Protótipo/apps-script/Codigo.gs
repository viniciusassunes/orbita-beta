/**
 * ÓRBITA BETA — leitor de e-mail (SOMENTE LEITURA) · versão 3
 * Busca na caixa de entrada só as conversas com alguma palavra-chave, confirma a palavra-chave
 * na primeira mensagem de cada conversa e devolve JSON, do e-mail mais recente para o mais antigo.
 * Versão 3: e-mail cujo assunto começa com "Confirmação de entrega:" nunca é solicitação (RN-10);
 * ele é lido à parte e ligado à solicitação pelo código (RN-11), virando o campo "entrega".
 * Não apaga, não move, não marca como lido e não envia nada.
 */
var LIMITE = 20;       // quantidade máxima de conversas por busca (RF-01)
var CORPO_MAX = 6000;  // tamanho máximo do corpo, em caracteres (RF-01)
var LIMITE_CONFIRMACOES = 50;  // quantidade máxima de conversas de confirmação lidas por busca (RF-13)
var PREFIXO_CONFIRMACAO = 'Confirmação de entrega:';  // início exato do assunto da confirmação (RN-10)

// Palavras-chave: ficam na configuração, fora do código (ADR-10, RNF-15).
// Onde: editor do Apps Script → Configurações do projeto → Propriedades do script.
// Propriedade PALAVRAS_CHAVE, valores separados por ponto e vírgula. Ex.: reunião;alinhamento
// Lista vazia ou ausente = o leitor recusa a leitura (RN-06, erro E03).
function lerPalavrasChave_() {
  var valor = PropertiesService.getScriptProperties().getProperty('PALAVRAS_CHAVE') || '';
  return valor.split(';').map(function (p) { return p.trim(); })
    .filter(function (p) { return p.length > 0; });
}

// Entrada da página web (GET). Devolve JSON, ou JSONP se vier ?callback=nome
function doGet(e) {
  var texto = JSON.stringify(responder_());
  var cb = e && e.parameter && e.parameter.callback;
  if (cb && /^[A-Za-z_$][A-Za-z0-9_$.]*$/.test(cb)) {
    return ContentService.createTextOutput(cb + '(' + texto + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(texto).setMimeType(ContentService.MimeType.JSON);
}

// Rode esta função no editor para autorizar e ver o resultado no Registro de execução
function testar() {
  Logger.log(JSON.stringify(responder_(), null, 2));
}

// Rode no editor para ver cada confirmação lida: remetente cru, endereço extraído, resposta e código (RF-13).
function testarConfirmacoes() {
  var lista = lerConfirmacoes_();
  Logger.log('Confirmações lidas: ' + lista.length);
  lista.forEach(function (c) {
    Logger.log(JSON.stringify({ assunto: c.assunto, de_bruto: c.de_bruto, de_email: c.de_email,
      resposta: c.resposta, codigo: c.codigo, data: c.data }));
  });
}

// Sem palavra-chave configurada, nada é lido (RN-06, E03).
function responder_() {
  var palavras = lerPalavrasChave_();
  if (!palavras.length) {
    return { gerado_em: new Date().toISOString(), erro: 'E03',
      mensagem: 'Nenhuma palavra-chave cadastrada. Cadastre ao menos uma palavra-chave para buscar as solicitações.' };
  }
  return lerCaixa_(palavras);
}

function normalizar_(t) {
  return (t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

// Confirmação final da RN-01: assunto ou corpo contém a palavra-chave, sem diferenciar maiúsculas e acentos.
function temPalavra_(texto, palavras) {
  var n = normalizar_(texto);
  return palavras.some(function (p) { return n.indexOf(normalizar_(p)) >= 0; });
}

// Monta a busca do Gmail já restrita às palavras-chave (fecha R-06).
// Cada palavra entra duas vezes: como foi cadastrada e sem acento. Ex.: in:inbox ("reunião" OR "reuniao")
// A busca do Gmail acha palavras inteiras; quem decide se o e-mail entra é sempre temPalavra_ (R-08).
function montarBusca_(palavras) {
  var termos = [];
  palavras.forEach(function (p) {
    [p.toLowerCase(), normalizar_(p)].forEach(function (t) {
      t = t.replace(/"/g, '').trim();
      if (t && termos.indexOf(t) < 0) termos.push(t);
    });
  });
  return 'in:inbox (' + termos.map(function (t) { return '"' + t + '"'; }).join(' OR ') + ')' +
    ' -subject:"confirmação de entrega" -subject:"confirmacao de entrega"';   // confirmações ficam fora (RN-10)
}

// RN-10: o assunto começa com "Confirmação de entrega:" (sem diferenciar maiúsculas e acentos).
function ehConfirmacao_(assunto) {
  return normalizar_(assunto).trim().indexOf(normalizar_(PREFIXO_CONFIRMACAO)) === 0;
}

// O Gmail às vezes devolve remetente/destinatário com < > " escritos como &lt; &gt; &quot; (ex.: nome entre aspas).
function desescapar_(t) {
  return (t || '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'").replace(/&amp;/g, '&');
}

// Endereço de e-mail puro, em minúsculas. Ex.: "Nome <pessoa@example.com>" → pessoa@example.com
function enderecoDe_(texto) {
  var t = desescapar_(texto);
  var m = /<([^>]+)>/.exec(t) || /[^\s<>"',;]+@[^\s<>"',;]+/.exec(t);
  return (m ? (m[1] || m[0]) : t).trim().toLowerCase();
}

// Lê as confirmações (RF-13). Assunto válido (RN-11):
//   Confirmação de entrega: Sim · Ref. <código> · <assunto original>   (ou Não no lugar de Sim)
// Uma conversa pode juntar várias confirmações de mesmo assunto: lê todas as mensagens.
// A busca leva as duas formas: no leitor, subject: sem acento NÃO acha o assunto com acento (T-22).
function lerConfirmacoes_() {
  var lista = [];
  GmailApp.search('in:inbox (subject:"confirmação de entrega" OR subject:"confirmacao de entrega")', 0, LIMITE_CONFIRMACOES).forEach(function (t) {
    t.getMessages().forEach(function (m) {
      var assunto = m.getSubject() || '';
      if (!ehConfirmacao_(assunto)) return;
      var r = /^confirmacao de entrega:\s*(sim|nao)\b.*?\bref\.?\s*([0-9a-z]+)/.exec(normalizar_(assunto).trim());
      if (!r) return;   // assunto alterado: não liga a nenhuma solicitação
      lista.push({ resposta: r[1], codigo: r[2], de_email: enderecoDe_(m.getFrom()), data: m.getDate(),
        de_bruto: m.getFrom(), assunto: assunto });   // de_bruto e assunto: só para testarConfirmacoes()
    });
  });
  return lista;
}

// RN-11: vale a confirmação mais recente com o mesmo código e o mesmo remetente da solicitação.
function ligarConfirmacao_(item, confirmacoes) {
  var valida = null;
  confirmacoes.forEach(function (c) {
    if (c.codigo !== item.id.toLowerCase() || c.de_email !== enderecoDe_(item.de_email)) return;
    if (!valida || c.data.getTime() > valida.data.getTime()) valida = c;
  });
  item.entrega = valida ? valida.resposta : null;           // 'sim', 'nao' ou null (sem confirmação)
  item.entrega_em = valida ? valida.data.toISOString() : null;
}

function lerCaixa_(palavras) {
  var itens = GmailApp.search(montarBusca_(palavras), 0, LIMITE).map(function (t) {
    var m = t.getMessages()[0]; // primeira mensagem da conversa (a original)
    var assunto = m.getSubject() || '';
    var corpo = (m.getPlainBody() || '').substring(0, CORPO_MAX);
    if (ehConfirmacao_(assunto)) return null;   // confirmação nunca é solicitação (RN-10)
    if (!temPalavra_(assunto + '\n' + corpo, palavras)) return null; // sem palavra-chave: não sai do Google
    var de = /^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/.exec(desescapar_(m.getFrom()));
    return {
      id: m.getId(),   // código da solicitação: liga a confirmação (RN-11)
      assunto: assunto,
      de_nome: de ? de[1].trim() : '',
      de_email: de ? de[2].trim() : enderecoDe_(m.getFrom()),
      para: desescapar_(m.getTo()),
      data: m.getDate().toISOString(),
      corpo: corpo
    };
  }).filter(function (x) { return x !== null; });

  // Ordem cronológica (RN-04, fecha R-07): maior data/hora da mensagem original primeiro,
  // sem depender da ordem do Gmail. Empate na mesma data/hora: mantém a ordem da busca.
  itens.sort(function (a, b) { return new Date(b.data).getTime() - new Date(a.data).getTime(); });
  var confirmacoes = lerConfirmacoes_();
  itens.forEach(function (item) { ligarConfirmacao_(item, confirmacoes); });
  return { gerado_em: new Date().toISOString(), itens: itens };
}
