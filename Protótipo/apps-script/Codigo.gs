/**
 * ÓRBITA BETA — leitor de e-mail (SOMENTE LEITURA) · versão 1
 * Busca na caixa de entrada só as conversas com alguma palavra-chave, confirma a palavra-chave
 * na primeira mensagem de cada conversa e devolve JSON, do e-mail mais recente para o mais antigo.
 * Não apaga, não move, não marca como lido e não envia nada.
 */
var LIMITE = 20;       // quantidade máxima de conversas por busca (RF-01)
var CORPO_MAX = 6000;  // tamanho máximo do corpo, em caracteres (RF-01)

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
  return 'in:inbox (' + termos.map(function (t) { return '"' + t + '"'; }).join(' OR ') + ')';
}

function lerCaixa_(palavras) {
  var itens = GmailApp.search(montarBusca_(palavras), 0, LIMITE).map(function (t) {
    var m = t.getMessages()[0]; // primeira mensagem da conversa (a original)
    var assunto = m.getSubject() || '';
    var corpo = (m.getPlainBody() || '').substring(0, CORPO_MAX);
    if (!temPalavra_(assunto + '\n' + corpo, palavras)) return null; // sem palavra-chave: não sai do Google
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

  // Ordem cronológica (RN-04, fecha R-07): maior data/hora da mensagem original primeiro,
  // sem depender da ordem do Gmail. Empate na mesma data/hora: mantém a ordem da busca.
  itens.sort(function (a, b) { return new Date(b.data).getTime() - new Date(a.data).getTime(); });
  return { gerado_em: new Date().toISOString(), itens: itens };
}
