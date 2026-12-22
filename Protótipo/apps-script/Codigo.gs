/**
 * ÓRBITA BETA — leitor de e-mail · versão 9
 * Busca na caixa de entrada só as conversas com alguma palavra-chave, confirma a palavra-chave
 * na primeira mensagem de cada conversa e devolve JSON, do e-mail mais recente para o mais antigo.
 * Versão 3: e-mail cujo assunto começa com "Confirmação de entrega:" nunca é solicitação (RN-10);
 * ele é lido à parte e ligado à solicitação pelo código (RN-11), virando o campo "entrega".
 * Versão 4: o leitor deixa de ser somente leitura. Ele também lê o Sim/Não escrito em resposta ao e-mail
 * da equipe; o primeiro Sim encerra a demanda; a equipe pode encerrar pela tela, com justificativa.
 * Encerrar = enviar o e-mail de encerramento na conversa da solicitação, para o solicitante e com cópia
 * para a caixa. Esse e-mail é o registro: o leitor o reconhece pela primeira linha "Demanda encerrada.".
 * O encerramento pelo Sim roda na leitura automática (versão 9) ou à mão, por processarEncerramentos.
 * Não apaga, não move e não marca como lido.
 * Versão 5: liga a solicitação ao número da CAU (sistema de atendimento da tecnologia). A CAU chega depois, como
 * e-mail com a chave "CAU<número>" no assunto e o mesmo texto do pedido. Ela não abre demanda nova: complementa a solicitação (RN-19); o leitor a liga
 * à solicitação cujo texto está contido no texto da CAU (RN-20). Ler a CAU não muda nada na caixa.
 * Versão 6: a mesma solicitação aceita várias CAUs de números diferentes e complementares (RN-21). O campo interno
 * "cau" passa a ser uma lista de números, em ordem de chegada.
 * Versão 7: registro. Cada solicitação lida ganha um registro gravado nas Propriedades do script (RN-23), com o número
 * COM + AAMM + sequência do mês, sem zero à esquerda (RN-24). A mesma conversa nunca ganha um segundo número. O registro
 * nasce no Buscar, na leitura automática (versão 9) e em processarEncerramentos.
 * Versão 8: lista na tela; o leitor não mudou.
 * Versão 9: leitura automática (RN-26). A função leituraAutomatica roda por acionador de tempo, em intervalo fixo:
 * confere se a caixa mudou e, só se mudou, lê, registra as solicitações novas e encerra as demandas com Sim novo (RN-27).
 * A tela aberta pergunta de minuto em minuto se houve mudança (?acao=situacao), sem gastar chamadas ao Gmail (RF-28).
 */
var LIMITE = 20;       // quantidade máxima de conversas por busca (RF-01)
var CORPO_MAX = 6000;  // tamanho máximo do corpo, em caracteres (RF-01)
var LIMITE_CONFIRMACOES = 50;  // quantidade máxima de conversas de confirmação lidas por busca (RF-13)
var PREFIXO_CONFIRMACAO = 'Confirmação de entrega:';  // início exato do assunto da confirmação (RN-10)
var LIMITE_RESPOSTAS = 50;   // quantidade máxima de conversas de resposta da equipe lidas por busca (v4)
var JUSTIFICATIVA_MAX = 500; // tamanho máximo da justificativa de encerramento, em caracteres (v4)
var MARCA_ENCERRAMENTO = 'Demanda encerrada.';     // primeira linha exata do e-mail de encerramento (v4)
var ROTULO_CODIGO = 'Código da demanda:';          // linha da resposta da equipe que leva o código (v4)
var PREFIXO_REGISTRO = 'COM';   // v7 (RN-24): início do número de registro
var CHAVE_REGISTRO = 'REG_';      // v7: propriedade REG_<id da conversa> = registro em JSON (RN-23)
var CHAVE_CONTADOR = 'CONT_';     // v7: propriedade CONT_<AAMM> = último número do mês (RN-24)
var ASSUNTO_REGISTRO_MAX = 200;   // v7: assunto guardado no registro, em caracteres (cada valor da propriedade tem limite de ~9 KB)
var CHAVE_LEITURA = 'LEITURA_AUTOMATICA';   // v9: propriedade com a última leitura automática, em JSON (RN-26)
var CHAVE_LEITURA_INICIO = 'LEITURA_AUTOMATICA_INICIO';   // v9: data e hora da primeira leitura automática (RN-27)
var CONVERSAS_MARCA = 5;   // v9: conversas mais recentes comparadas para saber se a caixa mudou
var LIMITE_CAU = 50;   // quantidade de conversas mais recentes da caixa de entrada lidas em busca de CAU (v5)
// v4 (RN-18): nome do departamento, na configuração (Propriedades do script → DEPARTAMENTO). Sem valor = "ABC" (fictício).
// O link "Abrir nova solicitação" abre o assunto "Solicitação <departamento>"; assunto que começa assim é solicitação.
function lerDepartamento_() {
  return (PropertiesService.getScriptProperties().getProperty('DEPARTAMENTO') || 'ABC').trim();
}
function assuntoNovaDemanda_() {
  return 'Solicitação ' + lerDepartamento_();
}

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
// v9: ?acao=situacao devolve só as horas da leitura automática, sem ler a caixa (RF-28).
// v4: ?acao=encerrar&id=<código>&justificativa=<texto> encerra pela equipe (devolve o resultado em JSON).
function doGet(e) {
  var p = (e && e.parameter) || {};
  var texto = JSON.stringify(p.acao === 'encerrar' ? encerrarPelaEquipe_(p.id, p.justificativa) :
    p.acao === 'situacao' ? situacaoDaLeitura_() : responder_());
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

// v4: rode no editor para ver as respostas escritas (Sim/Não) lidas nas conversas de resposta da equipe.
function testarRespostasEscritas() {
  var lista = lerRespostasEscritas_();
  Logger.log('Respostas escritas lidas: ' + lista.length);
  lista.forEach(function (c) { Logger.log(JSON.stringify(c)); });
}

// v5/v6: rode no editor para ver cada CAU lida, o número e a qual solicitação ficou ligada (RF-19, RN-20).
// A tela mostra só a solicitação mais recente; os casos com mais de uma solicitação se provam aqui.
function testarCaus() {
  var palavras = lerPalavrasChave_();
  if (!palavras.length) { Logger.log('Sem palavra-chave (E03).'); return; }
  Logger.log('Leitor v6 · várias CAUs (diagnóstico das 10 conversas mais recentes da caixa de entrada):');
  var caixa = enderecoCaixa_();
  GmailApp.search('in:inbox', 0, 10).forEach(function (t) {
    t.getMessages().forEach(function (m) {
      Logger.log(JSON.stringify({ assunto: m.getSubject(), de: enderecoDe_(m.getFrom()), da_caixa: enderecoDe_(m.getFrom()) === caixa,
        cau: numeroCau_(m.getSubject() || '') }));
    });
  });
  var r = lerCaixa_(palavras);
  Logger.log('CAUs lidas: ' + r.caus.length);
  r.caus.forEach(function (c) {
    Logger.log('Texto da CAU ' + c.numero + ': ' + c.texto.substring(0, 200));
    Logger.log(JSON.stringify({ cau: c.numero, recebida_em: c.data, assunto: c.assunto,
      ligada_a: c.ligada ? c.ligada.assunto + ' (' + c.ligada.id + ', ' + c.ligada.data + ')' + (c.ligada.complementar ? ' · complementar' : '') : 'nenhuma solicitação' }));
  });
  Logger.log('Solicitações: ' + r.itens.length);
  r.itens.forEach(function (i) {
    Logger.log(JSON.stringify({ assunto: i.assunto, data: i.data, cau: i.cau.length ? i.cau.join(', ') : 'registro não identificado',
      texto_comparado: textoComparavel_(semAssinatura_(i.corpo)).substring(0, 200) }));
  });
}

// v4: encerramento pelo Sim. Para cada solicitação com Sim e ainda aberta, envia o encerramento (RN-14).
// Roda à mão no editor e vale para QUALQUER Sim, inclusive os anteriores à leitura automática (RN-27).
// O acionador de tempo usa leituraAutomatica, não esta função.
function processarEncerramentos() {
  var palavras = lerPalavrasChave_();
  if (!palavras.length) return;
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return;   // outra execução já está trabalhando
  try {
    var itens = lerCaixa_(palavras).itens;
    registrar_(itens, true);
    itens.forEach(function (item) {
      if (item.estado === 'encerrada' || !item.primeiro_sim_em) return;
      enviarEncerramento_(item.id, 'solicitante', '', new Date(item.primeiro_sim_em));
      Logger.log('Encerrada pelo Sim do solicitante: ' + item.assunto);
    });
  } finally {
    lock.releaseLock();
  }
}

/* ---------- Leitura automática (versão 9: RN-26, RN-27) ---------- */

// RN-26: função do acionador de tempo (o intervalo é escolhido no acionador, criado na página Acionadores do editor).
// Caixa igual à da última leitura = saída rápida, sem ler as mensagens. Caixa mudou = lê tudo, registra e encerra.
// A hora só é gravada quando a leitura termina: se o serviço de e-mail falhar, a tela continua com a hora anterior.
function leituraAutomatica() {
  var comeco = new Date();
  var palavras = lerPalavrasChave_();
  if (!palavras.length) { Logger.log('Leitura automática não realizada: nenhuma palavra-chave cadastrada (E03).'); return; }
  var props = PropertiesService.getScriptProperties();
  var desde = props.getProperty(CHAVE_LEITURA_INICIO);
  if (!desde) {
    desde = comeco.toISOString();
    props.setProperty(CHAVE_LEITURA_INICIO, desde);
  }
  var ultima = lerLeituraAutomatica_();
  var marca = marcaDaCaixa_(palavras);   // tirada ANTES da leitura: o que chegar durante ela muda a próxima marca
  var resumo = 'caixa sem mudança';
  var mudou_em = ultima ? ultima.mudou_em || ultima.em : null;
  if (!ultima || ultima.marca !== marca) {
    var itens = lerCaixa_(palavras).itens;
    var registro = registrar_(itens, false);
    var encerramento = encerrarSimNovos_(itens, new Date(desde));
    if (!registro.gravou || !encerramento.completo) marca = '';   // ficou pendência: a próxima leitura refaz tudo
    mudou_em = new Date().toISOString();
    resumo = 'registros novos: ' + (registro.novos.join(', ') || 'nenhum') + ' · demandas encerradas: ' + encerramento.enviados;
  }
  props.setProperty(CHAVE_LEITURA, JSON.stringify({ em: new Date().toISOString(), marca: marca, mudou_em: mudou_em }));
  Logger.log('Leitura automática concluída · ' + resumo + ' · duração: ' + ((Date.now() - comeco.getTime()) / 1000).toFixed(1) + ' s');
}

// Última leitura automática concluída: { em, marca, mudou_em }, ou null se nunca houve.
// mudou_em = última leitura automática que encontrou a caixa diferente e leu tudo.
function lerLeituraAutomatica_() {
  var valor = PropertiesService.getScriptProperties().getProperty(CHAVE_LEITURA);
  return valor ? JSON.parse(valor) : null;
}

// RF-28: o que a tela aberta consulta de minuto em minuto. Lê só uma propriedade do script: nenhuma chamada ao Gmail.
function situacaoDaLeitura_() {
  var ultima = lerLeituraAutomatica_();
  return { leitura_automatica_em: ultima ? ultima.em : null, caixa_mudou_em: ultima ? ultima.mudou_em || ultima.em : null };
}

// Marca da caixa = palavras-chave + código e hora da última mensagem das conversas mais recentes, recebidas ou enviadas.
// Qualquer e-mail novo muda a marca, também a resposta da equipe (que só aparece nos Enviados). Compara 5 conversas, e não 1, porque um e-mail pode aparecer na busca com atraso.
function marcaDaCaixa_(palavras) {
  return palavras.join(';') + '|' + GmailApp.search('in:inbox OR in:sent', 0, CONVERSAS_MARCA).map(function (t) {
    return t.getId() + ':' + t.getLastMessageDate().getTime();
  }).join('|');
}

// RN-27: a leitura automática só encerra pelo Sim recebido depois da primeira leitura automática.
// Sim anterior nunca gera e-mail sozinho: fica para processarEncerramentos, à mão.
function ehSimNovo_(item, desde) {
  return item.estado !== 'encerrada' && Boolean(item.primeiro_sim_em) && new Date(item.primeiro_sim_em).getTime() >= desde.getTime();
}

function encerrarSimNovos_(itens, desde) {
  var novos = itens.filter(function (item) { return ehSimNovo_(item, desde); });
  var r = { enviados: 0, completo: true };
  if (!novos.length) return r;
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) { r.completo = false; return r; }
  try {
    novos.forEach(function (item) {
      try {
        if (enviarEncerramento_(item.id, 'solicitante', '', new Date(item.primeiro_sim_em))) r.enviados += 1;
      } catch (e) {   // um envio com falha não impede os outros nem o registro
        r.completo = false;
        Logger.log('Encerramento não enviado (' + item.assunto + '): ' + e.message);
      }
    });
  } finally {
    lock.releaseLock();
  }
  return r;
}

// v9: rode no editor para conferir a leitura automática. Só consulta: não envia e-mail e não grava nada.
function testarLeituraAutomatica() {
  var fuso = Session.getScriptTimeZone();
  var data = function (iso) { return Utilities.formatDate(new Date(iso), fuso, 'dd/MM/yyyy HH:mm'); };
  var desde = PropertiesService.getScriptProperties().getProperty(CHAVE_LEITURA_INICIO);
  var ultima = lerLeituraAutomatica_();
  Logger.log('Primeira leitura automática: ' + (desde ? data(desde) : 'nenhuma'));
  Logger.log('Última leitura automática: ' + (ultima ? data(ultima.em) : 'nenhuma'));
  var palavras = lerPalavrasChave_();
  if (!palavras.length) { Logger.log('Nenhuma palavra-chave cadastrada (E03).'); return; }
  var pendentes = lerCaixa_(palavras).itens.filter(function (i) { return i.estado !== 'encerrada' && i.primeiro_sim_em; });
  Logger.log('Demandas com Sim e ainda abertas: ' + pendentes.length);
  pendentes.forEach(function (i) {
    Logger.log(i.assunto + ' · Sim em ' + data(i.primeiro_sim_em) + ' · ' + (desde && ehSimNovo_(i, new Date(desde))
      ? 'e-mail de encerramento sai na próxima leitura automática'
      : 'Sim anterior: nenhum e-mail automático; encerrar à mão com processarEncerramentos'));
  });
}

// Sem palavra-chave configurada, nada é lido (RN-06, E03).
function responder_() {
  var palavras = lerPalavrasChave_();
  if (!palavras.length) {
    return { gerado_em: new Date().toISOString(), erro: 'E03',
      mensagem: 'Nenhuma palavra-chave cadastrada. Cadastre ao menos uma palavra-chave para buscar as solicitações.' };
  }
  var situacao = situacaoDaLeitura_();   // v9: antes da leitura; mudança durante ela faz a tela aberta buscar de novo
  var r = lerCaixa_(palavras);
  registrar_(r.itens, false);   // v7 (RN-23): o registro nasce no Buscar
  r.leitura_automatica_em = situacao.leitura_automatica_em;   // v9 (RF-27): null = nenhuma leitura automática
  r.caixa_mudou_em = situacao.caixa_mudou_em;                 // v9 (RF-28)
  delete r.caus;   // v5: a lista de CAUs é só para testarCaus(); a tela recebe o número dentro de cada solicitação
  return r;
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
  // RN-18: assunto "Solicitação <departamento>" também entra (com e sem acento: no leitor, subject: sem acento não acha o acentuado, R-17).
  var marca = assuntoNovaDemanda_().toLowerCase().replace(/"/g, '');
  return 'in:inbox (' + termos.map(function (t) { return '"' + t + '"'; }).join(' OR ') +
    ' OR subject:"' + marca + '" OR subject:"' + normalizar_(marca) + '")' +
    ' -subject:"confirmação de entrega" -subject:"confirmacao de entrega"';   // confirmações ficam fora (RN-10)
}

// RN-10: o assunto começa com "Confirmação de entrega:" (sem diferenciar maiúsculas e acentos).
function ehConfirmacao_(assunto) {
  return normalizar_(assunto).trim().indexOf(normalizar_(PREFIXO_CONFIRMACAO)) === 0;
}

// v5 (RN-19): e-mail de CAU = assunto com a chave "CAU<número>": CAU colado ao número (só dígitos), sem traço nem espaço,
// como palavra inteira (antes e depois, nada de letra ou número). Ex.: "CAU12345 · Pedido de reunião". Formato SUPOSTO para o teste [U]; o formato real e o critério real
// (e-mail vindo da caixa do sistema que cria a CAU) ficam a definir. Devolve o número, ou null. Sem diferenciar maiúsculas.
function numeroCau_(assunto) {
  // Também aceita "CAU-12345" e "CAU 12345" (traço ou espaço entre CAU e o número) [U]: o formato real fica a definir.
  var r = /(?:^|[^a-z0-9])cau[ \-\u2010-\u2015]?(\d+)(?![0-9])/.exec(normalizar_(assunto));
  return r ? r[1] : null;
}

// v5 (RN-20, T-31): o pedido é comparado SEM a assinatura. A assinatura começa na linha "-- " (padrão do e-mail);
// a CAU pode vir sem ela (T-31: a CAU 22222 não ligou porque o pedido tinha assinatura e a CAU não).
function semAssinatura_(t) {
  return (t || '').split(/\r?\n-- ?\r?\n/)[0];
}

// v5 (RN-20): texto comparável = sem acentos, em minúsculas, só letras e números, separados por um espaço.
function textoComparavel_(t) {
  return normalizar_(t).replace(/[^a-z0-9]+/g, ' ').trim();
}

// v5 (RF-19): lê os e-mails de CAU da caixa de entrada (todas as mensagens de cada conversa, menos as da própria caixa).
// Um número aparece uma vez só: vale o primeiro e-mail com aquele número.
function lerCaus_(caixa) {
  var lista = [], vistos = {};
  // T-30: a busca do Gmail no leitor NÃO achou "CAU-12345" com subject:cau (a chave vira um termo só).
  // Por isso a busca não filtra: lê as conversas mais recentes da caixa de entrada e quem decide é numeroCau_.
  GmailApp.search('in:inbox', 0, LIMITE_CAU).forEach(function (t) {
    t.getMessages().forEach(function (m) {
      if (enderecoDe_(m.getFrom()) === caixa) return;
      var assunto = m.getSubject() || '';
      var numero = numeroCau_(assunto);
      if (!numero) return;
      lista.push({ numero: numero, assunto: assunto, data: m.getDate(), texto: textoComparavel_(m.getPlainBody()), ligada: null });
    });
  });
  lista.sort(function (a, b) { return a.data.getTime() - b.data.getTime(); });   // mais antiga primeiro
  return lista.filter(function (c) {
    if (vistos[c.numero]) return false;
    vistos[c.numero] = true;
    return true;
  });
}

// v5 (RN-20) + v6 (RN-21): cada CAU, da mais antiga para a mais nova, liga-se a UMA solicitação correspondente:
// texto do pedido contido no texto da CAU e pedido anterior à CAU. Solicitação sem texto (corpo vazio) nunca é ligada.
// Escolha (RN-21, opção A [U] 08/12): a correspondente mais antiga ainda sem número; se todas já têm número,
// a CAU soma-se à correspondente mais antiga (CAU complementar). CAU sem correspondente fica sem ligação.
function ligarCaus_(itens, caus) {
  var porData = itens.slice().sort(function (a, b) { return new Date(a.data).getTime() - new Date(b.data).getTime(); });
  caus.forEach(function (c) {
    var correspondentes = porData.filter(function (item) {
      if (new Date(item.data).getTime() >= c.data.getTime()) return false;
      var texto = textoComparavel_(semAssinatura_(item.corpo));
      return Boolean(texto) && c.texto.indexOf(texto) >= 0;
    });
    if (!correspondentes.length) return;
    var semNumero = correspondentes.filter(function (item) { return !item.cau.length; });
    var item = semNumero.length ? semNumero[0] : correspondentes[0];
    if (!item.cau.length) item.cau_em = c.data.toISOString();   // chegada da 1ª CAU
    item.cau.push(c.numero);                  // interno e temporário: só a tela mostra (ordem de chegada)
    c.ligada = { id: item.id, assunto: item.assunto, data: item.data, complementar: item.cau.length > 1 };
  });
}

// RN-18: o assunto começa com "Solicitação <departamento>" (link do e-mail de encerramento) = solicitação, mesmo sem palavra-chave.
function ehNovaDemanda_(assunto) {
  return normalizar_(assunto).trim().indexOf(normalizar_(assuntoNovaDemanda_())) === 0;
}

// O Gmail às vezes devolve remetente/destinatário com < > " escritos como &lt; &gt; &quot; (ex.: nome entre aspas).
// T-31: às vezes vem escapado duas vezes (&amp;lt;): desfaz até não mudar mais (no máximo 3 vezes).
function desescapar_(t) {
  var r = t || '';
  for (var i = 0; i < 3; i++) {
    var antes = r;
    r = r.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    if (r === antes) break;
  }
  return r;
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
      lista.push({ origem: 'link', resposta: r[1], codigo: r[2], de_email: enderecoDe_(m.getFrom()), data: m.getDate(),
        de_bruto: m.getFrom(), assunto: assunto });   // de_bruto e assunto: só para testarConfirmacoes()
    });
  });
  return lista;
}

// Endereço da caixa: a conta que roda o leitor.
function enderecoCaixa_() {
  return (Session.getEffectiveUser().getEmail() || '').toLowerCase();
}

// Primeira linha com texto. Numa resposta, é o que a pessoa escreveu (a citação vem depois).
function primeiraLinha_(texto) {
  var linhas = (texto || '').split(/\r?\n/);
  for (var i = 0; i < linhas.length; i++) { if (linhas[i].trim()) return linhas[i].trim(); }
  return '';
}

// v4 (RN-13): Sim ou Não escrito pelo solicitante em resposta ao e-mail da equipe.
// A resposta da equipe sai como e-mail separado (R-10), então a resposta do solicitante cai na conversa
// da resposta da equipe, não na da solicitação. A ligação é pelo código: a resposta da equipe leva a linha
// "Código da demanda: <código>". Vale a primeira linha escrita: começa com "sim" ou "não" (sem diferenciar
// maiúsculas e acentos). Ex.: "Sim, obrigado" = sim.
function lerRespostasEscritas_() {
  var caixa = enderecoCaixa_();
  var lista = [];
  GmailApp.search('in:inbox ("código da demanda" OR "codigo da demanda")', 0, LIMITE_RESPOSTAS).forEach(function (t) {
    var mensagens = t.getMessages();
    if (mensagens.length < 2 || enderecoDe_(mensagens[0].getFrom()) !== caixa) return;   // só conversa aberta pela caixa
    var c = /codigo da demanda:\s*([0-9a-z]+)/.exec(normalizar_(mensagens[0].getPlainBody()));
    if (!c) return;
    mensagens.slice(1).forEach(function (m) {
      var de = enderecoDe_(m.getFrom());
      if (de === caixa) return;
      var r = /^(sim|nao)\b/.exec(normalizar_(primeiraLinha_(m.getPlainBody())));
      if (!r) return;
      lista.push({ origem: 'escrita', resposta: r[1], codigo: c[1], de_email: de, data: m.getDate() });
    });
  });
  return lista;
}

// v4: a equipe já respondeu? A resposta da equipe leva "Código da demanda: <código>" (RN-13) e fica nos Enviados.
// O e-mail de encerramento também leva essa linha, mas começa com "Demanda encerrada." e não conta como resposta.
// Devolve { código: data da primeira resposta }.
function lerRespostasEnviadas_() {
  var caixa = enderecoCaixa_();
  var mapa = {};
  GmailApp.search('in:sent ("código da demanda" OR "codigo da demanda")', 0, LIMITE_RESPOSTAS).forEach(function (t) {
    t.getMessages().forEach(function (m) {
      if (enderecoDe_(m.getFrom()) !== caixa) return;
      var corpo = m.getPlainBody() || '';
      if (primeiraLinha_(corpo) === MARCA_ENCERRAMENTO) return;
      var c = /codigo da demanda:\s*([0-9a-z]+)/.exec(normalizar_(corpo));
      if (!c) return;
      if (!mapa[c[1]] || m.getDate().getTime() < mapa[c[1]].getTime()) mapa[c[1]] = m.getDate();
    });
  });
  return mapa;
}

// RN-11 (v3) + RN-14 (v4): só valem as confirmações com o mesmo código e o mesmo remetente da solicitação.
// O primeiro Sim encerra: depois dele, nada mais conta, e a entrega fica "sim".
// Sem Sim: vale a confirmação mais recente (só pode ser Não).
function ligarConfirmacao_(item, confirmacoes) {
  var minhas = confirmacoes.filter(function (c) {
    return c.codigo === item.id.toLowerCase() && c.de_email === enderecoDe_(item.de_email);
  });
  var primeiroSim = null, maisRecente = null;
  minhas.forEach(function (c) {
    if (c.resposta === 'sim' && (!primeiroSim || c.data.getTime() < primeiroSim.data.getTime())) primeiroSim = c;
    if (!maisRecente || c.data.getTime() > maisRecente.data.getTime()) maisRecente = c;
  });
  var valida = primeiroSim || maisRecente;
  item.entrega = valida ? valida.resposta : null;           // 'sim', 'nao' ou null (sem confirmação)
  item.entrega_em = valida ? valida.data.toISOString() : null;
  item.primeiro_sim_em = primeiroSim ? primeiroSim.data.toISOString() : null;
}

// v4 (RN-15): o registro do encerramento é o próprio e-mail de encerramento, na conversa da solicitação,
// enviado pela caixa e com a primeira linha "Demanda encerrada.". Vale o primeiro: encerrou, está encerrado.
function lerEncerramento_(thread, caixa) {
  var mensagens = thread.getMessages();
  for (var i = 1; i < mensagens.length; i++) {
    var m = mensagens[i];
    if (enderecoDe_(m.getFrom()) !== caixa) continue;
    var corpo = m.getPlainBody() || '';
    if (primeiraLinha_(corpo) !== MARCA_ENCERRAMENTO) continue;
    var j = /^Justificativa:\s*(.*)$/m.exec(corpo);
    return { em: m.getDate().toISOString(), por: j ? 'equipe' : 'solicitante', justificativa: j ? j[1].trim() : '' };
  }
  return null;
}

function escaparHtml_(t) {
  return String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function formatarDataEmail_(d) {
  return Utilities.formatDate(d, Session.getScriptTimeZone(), "dd/MM/yyyy 'às' HH:mm");
}

// v4 (RF-17): envia o e-mail de encerramento em resposta à solicitação, para o solicitante, com cópia
// para a caixa. Sem a opção Não; com "Abrir nova solicitação". Não envia se a demanda já estiver encerrada.
function enviarEncerramento_(id, por, justificativa, quando) {
  var caixa = enderecoCaixa_();
  var m = GmailApp.getMessageById(id);
  var conversa = m.getThread();
  conversa.refresh();   // v9: a leitura foi feita antes da trava; relê para não encerrar duas vezes
  if (lerEncerramento_(conversa, caixa)) return false;
  // Texto direto [U] 06/12/2026: o que aconteceu, por quê e o que fazer se precisar de algo novo.
  var motivo = por === 'equipe'
    ? 'A equipe de atendimento encerrou esta demanda em ' + formatarDataEmail_(quando) + '.\nJustificativa: ' + justificativa
    : 'Você confirmou a entrega em ' + formatarDataEmail_(quando) + '. Por isso, esta demanda foi encerrada.';
  var link = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(caixa) +
    '&su=' + encodeURIComponent(assuntoNovaDemanda_()) +
    // Cursor do Gmail fica sempre no início do corpo: linhas em branco primeiro (lugar de escrever), recado no fim [U].
    // O Gmail apara quebras de linha no INÍCIO do corpo; o espaço invisível (\u00A0) na 1ª linha segura as linhas em branco.
    '&body=' + encodeURIComponent('\u00A0\n\n\nNova solicitação para o departamento ' + lerDepartamento_() + '.');
  // Texto puro: é o que o leitor lê (marca, justificativa, código). HTML: o mesmo texto, com o link escondido atrás de
  // "Abrir nova solicitação" no lugar do endereço longo (v4 [U]: o link cru ficava feio).
  var corpo = MARCA_ENCERRAMENTO + '\n\n' + motivo + '\n\n' +
    'Respostas a este e-mail não reabrem a demanda.\n\n' +
    'Precisa de algo novo? Abra uma nova solicitação por este link:\n' + link + '\n\n' +
    ROTULO_CODIGO + ' ' + id;
  var html = '<p><strong>' + MARCA_ENCERRAMENTO + '</strong></p>' +
    '<p>' + escaparHtml_(motivo).replace(/\n/g, '<br>') + '</p>' +
    '<p>Respostas a este e-mail não reabrem a demanda.</p>' +
    '<p>Precisa de algo novo? <a href="' + escaparHtml_(link) + '">Abrir nova solicitação</a></p>' +
    '<p style="color:#666">' + ROTULO_CODIGO + ' ' + escaparHtml_(id) + '</p>';
  m.reply(corpo, { cc: caixa, htmlBody: html });
  return true;
}

// v4 (RF-16, RN-16): a equipe encerra qualquer demanda pela tela, com justificativa obrigatória.
function encerrarPelaEquipe_(id, justificativa) {
  var texto = (justificativa || '').replace(/\s+/g, ' ').trim().substring(0, JUSTIFICATIVA_MAX);
  if (!texto) return { erro: 'E07', mensagem: 'Escreva a justificativa antes de encerrar.' };
  var m = null;
  try { m = GmailApp.getMessageById(String(id || '')); } catch (e) { m = null; }
  if (!m) return { erro: 'E08', mensagem: 'A demanda não foi encontrada na caixa.' };
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return { erro: 'E09', mensagem: 'A caixa está ocupada. Tente de novo em instantes.' };
  try {
    var enviado = enviarEncerramento_(m.getId(), 'equipe', texto, new Date());
    return { ok: true, ja_estava_encerrada: !enviado };
  } finally {
    lock.releaseLock();
  }
}

/* ---------- Registro (versão 7: RN-23, RN-24) ---------- */

// RN-24: número = COM + AAMM (ano e mês com 2 dígitos) + sequência do mês, sem zero à esquerda. Ex.: COM26121, COM270113.
// O mês é o da gravação do registro. A sequência recomeça em 1 a cada mês.
function numeroRegistro_(aamm, sequencia) {
  return PREFIXO_REGISTRO + aamm + sequencia;
}

// RN-23: grava ou atualiza o registro de cada solicitação lida. Campos: número, CAU, assunto, remetente, data e hora
// da solicitação, estado (e a data da gravação). Chave = id da conversa: a mesma conversa nunca ganha um segundo número.
// Numeração na ordem de chegada (data da solicitação, mais antiga primeiro). Só grava o que é novo ou mudou.
// jaTemTrava = true quando quem chama já segura a trava do script (processarEncerramentos).
// Devolve no item: registro (número) e registrada_em. Sem trava livre: devolve só os números já gravados.
// v9: retorna { gravou, novos }: gravou = false sem trava livre; novos = números criados nesta leitura.
function registrar_(itens, jaTemTrava) {
  var resultado = { gravou: true, novos: [] };
  if (!itens.length) return resultado;
  var props = PropertiesService.getScriptProperties();
  var lock = jaTemTrava ? null : LockService.getScriptLock();
  var podeGravar = jaTemTrava || lock.tryLock(10000);
  resultado.gravou = podeGravar;
  try {
    var todas = props.getProperties();
    var novas = {};
    var agora = new Date();
    var aamm = Utilities.formatDate(agora, Session.getScriptTimeZone(), 'yyMM');
    var chaveContador = CHAVE_CONTADOR + aamm;
    var contador = Number(todas[chaveContador] || 0);
    itens.slice().sort(function (a, b) { return new Date(a.data).getTime() - new Date(b.data).getTime(); })
      .forEach(function (item) {
        var chave = CHAVE_REGISTRO + item.conversa;
        var reg = todas[chave] ? JSON.parse(todas[chave]) : null;
        if (!reg && !podeGravar) return;   // sem trava: não cria número (evita número repetido)
        var mudou = false;
        if (!reg) {
          contador += 1;
          novas[chaveContador] = String(contador);
          reg = { numero: numeroRegistro_(aamm, contador), registrada_em: agora.toISOString() };
          resultado.novos.push(reg.numero);
          mudou = true;
        }
        var atual = { cau: item.cau.join(', '), assunto: (item.assunto || '').substring(0, ASSUNTO_REGISTRO_MAX),
          remetente: enderecoDe_(item.de_email), data: item.data, estado: item.estado };
        Object.keys(atual).forEach(function (k) { if (reg[k] !== atual[k]) { reg[k] = atual[k]; mudou = true; } });
        if (mudou) novas[chave] = JSON.stringify(reg);
        item.registro = reg.numero;
        item.registrada_em = reg.registrada_em;
      });
    if (podeGravar && Object.keys(novas).length) props.setProperties(novas);
  } finally {
    if (lock && podeGravar) lock.releaseLock();
  }
  return resultado;
}

// v7: rode no editor para ver os registros gravados e o tamanho ocupado (limite da propriedade: ~500 KB no total).
function testarRegistros() {
  var todas = PropertiesService.getScriptProperties().getProperties();
  var bytes = 0;
  Object.keys(todas).forEach(function (k) { bytes += k.length + todas[k].length; });
  var registros = Object.keys(todas).filter(function (k) { return k.indexOf(CHAVE_REGISTRO) === 0; })
    .map(function (k) { return JSON.parse(todas[k]); })
    .sort(function (a, b) { return a.registrada_em < b.registrada_em ? -1 : a.registrada_em > b.registrada_em ? 1 : a.numero.length - b.numero.length || (a.numero < b.numero ? -1 : 1); });
  Logger.log('Registros: ' + registros.length + ' · espaço usado nas propriedades: ~' + Math.round(bytes / 1024) + ' KB de ~500 KB');
  Object.keys(todas).filter(function (k) { return k.indexOf(CHAVE_CONTADOR) === 0; })
    .forEach(function (k) { Logger.log('Contador ' + k.substring(CHAVE_CONTADOR.length) + ': ' + todas[k]); });
  registros.forEach(function (r) { Logger.log(JSON.stringify(r)); });
}

function lerCaixa_(palavras) {
  var caixa = enderecoCaixa_();
  var itens = GmailApp.search(montarBusca_(palavras), 0, LIMITE).map(function (t) {
    var m = t.getMessages()[0]; // primeira mensagem da conversa (a original)
    var assunto = m.getSubject() || '';
    var corpo = (m.getPlainBody() || '').substring(0, CORPO_MAX);
    if (ehConfirmacao_(assunto)) return null;   // confirmação nunca é solicitação (RN-10)
    if (numeroCau_(assunto)) return null;       // e-mail de CAU não abre demanda nova: complementa a solicitação (RN-19, v5)
    if (enderecoDe_(m.getFrom()) === caixa) return null;   // conversa aberta pela própria caixa nunca é solicitação (RN-17)
    if (!ehNovaDemanda_(assunto) && !temPalavra_(assunto + '\n' + corpo, palavras)) return null; // sem palavra-chave nem marca: não sai do Google
    var de = /^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/.exec(desescapar_(m.getFrom()));
    var enc = lerEncerramento_(t, caixa);
    return {
      id: m.getId(),   // código da solicitação: liga a confirmação (RN-11)
      conversa: t.getId(),   // v7: chave do registro (a mesma conversa nunca ganha um segundo número)
      assunto: assunto,
      de_nome: de ? de[1].trim() : '',
      de_email: de ? de[2].trim() : enderecoDe_(m.getFrom()),
      para: desescapar_(m.getTo()),
      data: m.getDate().toISOString(),
      corpo: corpo,
      estado: enc ? 'encerrada' : 'aberta',            // v4
      encerrada_em: enc ? enc.em : null,
      encerrada_por: enc ? enc.por : null,             // 'solicitante' (primeiro Sim) ou 'equipe'
      justificativa: enc ? enc.justificativa : null,
      cau: [],                                         // v5/v6: números da CAU, em ordem de chegada (vazia = sem número)
      cau_em: null
    };
  }).filter(function (x) { return x !== null; });

  // Ordem cronológica (RN-04, fecha R-07): maior data/hora da mensagem original primeiro,
  // sem depender da ordem do Gmail. Empate na mesma data/hora: mantém a ordem da busca.
  itens.sort(function (a, b) { return new Date(b.data).getTime() - new Date(a.data).getTime(); });
  var confirmacoes = lerConfirmacoes_().concat(lerRespostasEscritas_());
  var enviadas = lerRespostasEnviadas_();
  itens.forEach(function (item) {
    ligarConfirmacao_(item, confirmacoes);
    var r = enviadas[item.id.toLowerCase()];
    item.resposta_enviada_em = r ? r.toISOString() : null;   // interno e temporário: só decide a faixa
  });
  var caus = lerCaus_(caixa);
  ligarCaus_(itens, caus);
  return { gerado_em: new Date().toISOString(), itens: itens, caus: caus };
}
