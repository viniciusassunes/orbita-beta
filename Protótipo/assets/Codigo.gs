/**
 * ÓRBITA BETA — leitor de e-mail (SOMENTE LEITURA)
 * Lê os e-mails da caixa de entrada que tenham alguma palavra-chave e devolve JSON.
 * Não apaga, não move, não marca como lido e não envia nada.
 */
var LIMITE = 20;
var CORPO_MAX = 6000;

// Palavras-chave: o e-mail só passa se o assunto ou o corpo tiver alguma delas
// (sem diferenciar maiúsculas nem acentos). Lista vazia = sem filtro por palavra.
var PALAVRAS_CHAVE = ['Encontro XYZ', 'Documento XYZ'];

// Entrada da página web (GET). Devolve JSON, ou JSONP se vier ?callback=nome
function doGet(e) {
  var texto = JSON.stringify(lerCaixa_());
  var cb = e && e.parameter && e.parameter.callback;
  if (cb && /^[A-Za-z_$][A-Za-z0-9_$.]*$/.test(cb)) {
    return ContentService.createTextOutput(cb + '(' + texto + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(texto).setMimeType(ContentService.MimeType.JSON);
}

// Rode esta função no editor para autorizar e ver o resultado no Registro de execução
function testar() {
  Logger.log(JSON.stringify(lerCaixa_(), null, 2));
}

function normalizar_(t) {
  return (t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function tem_palavra_(texto) {
  if (!PALAVRAS_CHAVE.length) return true;
  var n = normalizar_(texto);
  return PALAVRAS_CHAVE.some(function (p) { return n.indexOf(normalizar_(p)) >= 0; });
}

function lerCaixa_() {
  var itens = GmailApp.search('in:inbox', 0, LIMITE).map(function (t) {
    var m = t.getMessages()[0]; // primeira mensagem da conversa (a original)
    var assunto = m.getSubject() || '';
    var corpo = (m.getPlainBody() || '').substring(0, CORPO_MAX);
    if (!tem_palavra_(assunto + '\n' + corpo)) return null; // sem palavra-chave: não sai do Google
    var de = /^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/.exec(m.getFrom() || '');
    return {
      assunto: assunto,
      de_nome: de ? de[1].trim() : '',
      de_email: de ? de[2].trim() : (m.getFrom() || '').trim(),
      para: m.getTo(),
      data: m.getDate().toISOString(),
      corpo: corpo
    };
  }).filter(function (x) { return x !== null; });
  return { gerado_em: new Date().toISOString(), itens: itens };
}