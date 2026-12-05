/**
 * ÓRBITA BETA — leitor de e-mail (SOMENTE LEITURA)
 * Lê os e-mails da caixa de entrada que tenham alguma palavra-chave e devolve JSON.
 * Não apaga, não move, não marca como lido e não envia nada.
 */
var LIMITE = 20;
var CORPO_MAX = 6000;

// Palavras-chave: ficam na configuração, fora do código (ADR-10, RNF-15).
// Onde: editor do Apps Script → Configurações do projeto → Propriedades do script.
// Propriedade PALAVRAS_CHAVE, valores separados por ponto e vírgula. Ex.: reunião;alinhamento
// O e-mail só passa se o assunto ou o corpo tiver alguma delas (sem diferenciar maiúsculas nem acentos).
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

function tem_palavra_(texto, palavras) {
  var n = normalizar_(texto);
  return palavras.some(function (p) { return n.indexOf(normalizar_(p)) >= 0; });
}

function lerCaixa_(palavras) {
  var itens = GmailApp.search('in:inbox', 0, LIMITE).map(function (t) {
    var m = t.getMessages()[0]; // primeira mensagem da conversa (a original)
    var assunto = m.getSubject() || '';
    var corpo = (m.getPlainBody() || '').substring(0, CORPO_MAX);
    if (!tem_palavra_(assunto + '\n' + corpo, palavras)) return null; // sem palavra-chave: não sai do Google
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