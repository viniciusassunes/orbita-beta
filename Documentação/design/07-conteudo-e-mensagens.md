# 07 · Conteúdo e mensagens

> **Para que serve:** reunir todos os textos que o usuário vê ou ouve, para design, desenvolvimento e suporte usarem as mesmas palavras.
> **Quem lê:** design, desenvolvimento e suporte.
> **Referência:** ISO 9241-210 (só nomes de seção)

## Tom de voz
Sem insumo: não há guia de marca nem pesquisa com usuários (ADR-13). Por enquanto, frases curtas, no presente, em pt-BR.

Regra dos avisos [U] 06/12/2026: todo aviso diz ao usuário o que aconteceu, em linguagem de usuário (sem termos internos como "palavra-chave" ou "busca"). O detalhe técnico, quando houver, vai numa linha pequena embaixo, para quem dá suporte.

## Princípio raiz: texto autoexplicativo [U] 09/12/2026 (ADR-20)
- Vale sempre para **mensagens** (avisos e estados da tela, e-mails do sistema, cartões de passo) e **textos de teste**: dizem sozinhos o que é, o que faz e o que se espera.
- Rótulos, botões e títulos: só quando houver risco de erro ou dúvida (ex.: botão que parece enviar e não envia). O que já é claro fica curto (ex.: "Solicitação").
- Texto sem destino é proibido: se não informa estado, ação ou resultado, sai.
- Linguagem de sistema: estado dito como fato, frase curta com ponto, sem "eu" e sem "aguarde".
- Texto de teste (o que se cola num campo durante um teste): `TESTE <ID> · <o que faz> · Espera: <o que deve acontecer>`. Ex.: "TESTE T-21 · abre o e-mail sem enviar · Espera: botão Marcar como enviada na tela".
- Textos atuais que ainda não cumprem: lista de sugestões para o dono do projeto aprovar; nunca bloqueia teste nem versão.
- 1ª revisão aplicada [U] 09/12/2026: 9 textos trocados (marcados [U] 09/12/2026 nas tabelas abaixo). Mantidos por decisão do dono do projeto: "Aguardando a confirmação do solicitante." e "Responder via e-mail".

## Capa (Entrada)
| Lugar | Texto |
|---|---|
| Frase | "A cada movimento, caminhos se encontram." |
| Atalho · título | "Solicitação" |
| Atalho · texto | "Solicitação recebida via e-mail." |
| Logo · nome acessível | "ÓRBITA" |

## Tela Solicitação
| Lugar | Texto |
|---|---|
| Botão · parado | "Buscar solicitações" [IA] 17/12/2026, v8 (antes "Buscar solicitação": a busca traz a lista inteira) |
| Botão · buscando | "Buscando…" |
| Cartão · rótulo | "Solicitação" (desde a v8, o cartão abre dentro do item da lista) |
| Cartão · sem assunto | "(sem assunto)" |
| Cartão · destinatário | "Para: …" |
| Sem solicitação | Principal: "Nenhuma solicitação encontrada." Linha pequena: "Nenhum e-mail da caixa tem palavra-chave cadastrada." [U] 09/12/2026 |
| Etiqueta CAU · sem número | "CAU: número não recebido" [U] 09/12/2026 (antes "CAU: registro não identificado"; regra na RF-21, ficha `../operacao/versoes/v6.md`) |
| Registro (v7) | Abaixo da etiqueta CAU, numa linha, separados por um filete: o número sozinho, sem rótulo (o prefixo COM já o identifica), e o recebimento, sempre em data e hora ("16/12 21:39"; data e hora da solicitação). Dica do mouse e nome acessível: "Recebida em [dd/mm/aaaa hh:mm]". [U] 17/12/2026 (antes numa linha só, "Registro … · Recebida em …"). Número no formato COM + AAMM + sequência do mês, sem zero à esquerda (ex.: COM26121). Regras RN-23, RN-24 e RF-22, ficha `../operacao/versoes/v7.md`. |
| Registro · sem número (v7) | "Registro não gerado" no lugar do número: o leitor não devolveu número (versão anterior implantada, ou gravação ocupada por outra execução). [IA] 17/12/2026 |
| Erro sem texto próprio no catálogo | "Não foi possível ler os e-mails agora." seguido do motivo |
| Logo do topo · nome acessível | "ÓRBITA, ir para a capa" |
| Seta de voltar · nome acessível | "Voltar para a capa" |

## Lista de solicitações (versão 8)
Regras RN-25, RF-23 a RF-25, ficha `../operacao/versoes/v8.md`. Textos [IA] 17/12/2026, pelo princípio raiz.

| Lugar | Texto |
|---|---|
| Título da lista | "Solicitações", só para leitor de tela (sem seção de título na tela) [U] 17/12/2026 |
| Contagem (abaixo do último item, logo acima de "Mostrar mais") [U] 17/12/2026 | "Exibindo [exibidos] de [total] solicitações." Com total 1: "Exibindo 1 de 1 solicitação." |
| Item · linha de cima | Número de registro │ recebimento ("COM261211 │ 16/12 21:39"), igual ao cartão (RF-22); sem número: "Registro não gerado" |
| Item · estado (etiqueta à direita) | "Resposta pendente" · "Aguardando confirmação" · "Entrega validada" · "Entrega contestada" · "Encerrada" (mesma situação da faixa do detalhe; cores da faixa) |
| Item · assunto | Assunto da solicitação; sem assunto: "(sem assunto)" |
| Item · CAU | "CAU: 12345, 67890"; sem número: "CAU: número não recebido" |
| Item · abrir e fechar | O item inteiro é um botão; a seta à direita aponta para baixo (fechado) e para cima (aberto). Nome acessível = o texto do item; estado aberto ou fechado anunciado pelo leitor de tela |
| Botão · fechar (topo do item aberto) | "Fechar detalhes" [IA>U] 17/12/2026, botão azul em destaque. Não é "Fechar solicitação", para não confundir com "Encerrar solicitação" (que encerra a demanda) |
| Botão · mostrar mais (embaixo do último item) | "Mostrar mais [n]", n = próximos itens, até o tamanho da página (no protótipo, 10). Some quando todos estão exibidos [U] 17/12/2026 |
| Sem solicitação | O mesmo aviso de antes ("Nenhuma solicitação encontrada."), sem lista |

## Motivos de erro (hoje)
| Situação | Motivo mostrado |
|---|---|
| Leitor não responde no tempo máximo (E01) | Sozinho, em duas linhas. Principal: "A busca não obteve resposta." Linha pequena: "O leitor não respondeu em [tempo máximo de espera] segundos." (o número é o tempo máximo de espera do ambiente; valor do protótipo em `../prototipo/01-correspondencia.md`) [U] 08/12/2026 |
| Leitor não configurado (E02) | Em duas linhas, acima da lista de exemplo (não bloqueia). Principal: "A busca não está configurada." Linha pequena: "Link do leitor não informado. A tela exibe solicitações de exemplo." [U] 08/12/2026; plural desde a v8 [IA] 17/12/2026 (antes "uma solicitação de exemplo") |
| Resposta do leitor inválida (E04) | Sozinho, em duas linhas. Principal: "A busca retornou um dado inválido." Linha pequena: "A resposta do leitor não pôde ser lida." [U] 08/12/2026 |
| Endereço do leitor não abre | Sozinho, sem o texto de erro antes, em duas linhas. Principal: "A busca falhou: o leitor não pôde ser acessado." Linha pequena: "Causa comum: limite diário do serviço de e-mail. Tente de novo mais tarde." [U] 09/12/2026 |
| Lista de palavras-chave vazia (E03) | Sozinho, sem o texto de erro antes, em duas linhas. Principal: "Nenhuma solicitação identificada: o sistema ainda não tem critérios para reconhecer e-mails de solicitação." Linha pequena: "A busca ainda não tem palavras-chave. Peça ao responsável pelo sistema para cadastrar pelo menos uma." [IA>U] 06/12/2026 |

## Resposta (versão 2)
| Lugar | Texto |
|---|---|
| Botão · abrir | "Responder solicitação" |
| Caixa · rótulo | "Resposta" |
| Caixa · ajuda | "A resposta abre no e-mail da equipe de atendimento, em nova aba, para conferência e envio." [U] 17/12/2026 (antes "A resposta abre no e-mail da equipe, numa nova aba, para conferir e enviar.", [U] 09/12/2026) |
| Conferência (uma linha cada) | "De" [conta que responde, só se configurada] · "Para" [endereço do remetente] · "Assunto" [assunto da resposta, RN-08] |
| Botão · abrir o e-mail | "Responder via e-mail" [U] 06/12/2026 (antes "Enviar resposta": o botão não envia, só abre o e-mail) |
| Botão · cancelar | "Cancelar" |
| Resposta vazia (E05) | "Escreva a resposta antes de enviar." [IA>U] 06/12/2026 |
| Aberta no e-mail (informação em destaque) | "Resposta aberta numa nova aba do e-mail. O envio é feito por lá." [U] 09/12/2026 |
| Botão · marcar | "Marcar como enviada" [U] 09/12/2026 (antes "Marcar como respondida"; um nome só para a 1ª resposta e o complemento) |
| Resposta aberta · trava (RN-22) | Linha pequena abaixo do aviso azul, só com a resposta aberta: "Nova resposta liberada depois de "Marcar como enviada" ou "Cancelar"." [IA] 09/12/2026 (regra na ficha `../operacao/versoes/v6.md`) |
| Botão · encerrar e voltar (RN-22) | "Encerrar e voltar ao início" [U] 09/12/2026: aparece depois de "Marcar como enviada", fecha a operação de resposta e devolve a tela ao início (não encerra a demanda) |
| Resposta encerrada (RN-22) | Principal: "Resposta encerrada. A resposta não foi gravada." Linha pequena: "Para atuar de novo, abra uma solicitação da lista." [IA] 17/12/2026, v8 (antes "Para atuar de novo, clique em "Buscar solicitação"."; o item se fecha e o aviso aparece acima da lista) [IA] 09/12/2026; final trocado em 17/12/2026 (antes "Nada foi gravado.": com o registro da v7, o sistema grava o registro, mas não a resposta) |
| Botão · complementar (RN-22) | "Complementar resposta" [U] 09/12/2026: aparece depois de "Marcar como enviada" e reabre o formulário para outra resposta |
| Marcada (sucesso) | "Marcada como enviada só nesta tela. A marcação não foi gravada." [U] 09/12/2026 (antes "Marcada como respondida…"); final trocado em 17/12/2026 (antes "Nada foi gravado.", v7) |
| Aba bloqueada (E06) | "Não foi possível abrir o e-mail. Permita novas abas neste navegador e tente de novo." [IA] |
| Seção · nome acessível | "Responder solicitação" |

## Entrega (versão 3)
| Lugar | Texto |
|---|---|
| Faixa · recebida (v4) | Principal: "Solicitação recebida. Resposta pendente." [U] 09/12/2026 Linha pequena: "Recebida em [data e hora]. Sem resposta da equipe de atendimento." [U] 17/12/2026 (antes "A equipe ainda não respondeu.": não dizia quem) |
| Faixa · aguardando | Principal: "Aguardando a confirmação do solicitante." Linha pequena (v4): "Resposta enviada pela equipe de atendimento em [data e hora]. Confirmação do solicitante pendente." [U] 17/12/2026 (antes "Resposta enviada em … Falta o solicitante dizer se a demanda foi entregue."). Principal mantido por decisão de 09/12/2026. |
| Faixa · validada | Principal: "Entrega validada pelo solicitante." Linha pequena: "Validada pelo solicitante em [data e hora]." [U] 17/12/2026 (antes "Validada em [data e hora].") Alerta dentro da faixa (caixa âmbar com ícone de relógio): "Encerramento pendente." [U] 16/12/2026 (antes: "O encerramento é feito na próxima verificação da caixa."; o encerramento roda à mão) |
| Faixa · contestada | Principal: "O solicitante contestou a entrega." Linha pequena: "Contestada pelo solicitante em [data e hora]." [U] 17/12/2026 (antes "Contestada em [data e hora]. Responda de novo ou encerre a demanda.", [U] 06/12/2026) |
| Faixa · encerrada (v4) | Principal: "Demanda encerrada." Linha pequena: pela equipe, "Encerrada pela equipe de atendimento em [data e hora]. Justificativa: [justificativa]" [U] 17/12/2026 (antes "pela equipe em"); pelo Sim, "Encerrada em [data e hora]. Entrega confirmada pelo solicitante." [U] 17/12/2026 (antes "Encerrada em [data e hora], depois que o solicitante confirmou a entrega.") |
| Fim da resposta (vai no e-mail) | "---", "Sua demanda foi entregue? Responda este e-mail com Sim ou Não, ou use um dos links:", "Sim: [link]", "Não: [link]", "Código da demanda: [código]" (RN-12; resposta escrita e código desde a v4) |
| Confirmação · corpo Sim | "Sim, a minha demanda foi entregue." + "Envie este e-mail sem mudar o assunto." (RN-12) |
| Confirmação · corpo Não | "Não, a minha demanda não foi entregue." + "Envie este e-mail sem mudar o assunto." (RN-12) |

Desde a versão 4, o leitor enxerga a resposta da caixa na conversa: a faixa "recebida" vale antes da resposta e a "aguardando" diz na linha pequena "Resposta enviada em [data e hora]" (antes, backlog; ver PAINEL, backlog item 2).

## Encerramento (versão 4)
| Lugar | Texto |
|---|---|
| Botão · abrir | "Encerrar solicitação" (encerra a demanda; não confundir com "Encerrar e voltar ao início", da resposta) |
| Caixa · rótulo | "Justificativa" |
| Caixa · ajuda | "Explique por que a demanda está sendo encerrada (até 500 caracteres). A justificativa vai por e-mail para o solicitante. Depois de encerrada, a demanda não pode ser reaberta." |
| Botão · confirmar | "Confirmar encerramento"; durante o envio, "Encerrando…" |
| Justificativa vazia (E07) | "Escreva a justificativa antes de encerrar." |
| Sucesso | "Demanda encerrada. E-mail com a justificativa enviado ao solicitante." [U] 09/12/2026 (o início "Demanda encerrada." não muda) |
| Já encerrada | "Esta demanda já estava encerrada. Nada foi enviado de novo." |
| Modo exemplo | "Modo de exemplo: demanda encerrada só nesta tela. Nenhum e-mail foi enviado." |
| Falha | "Não foi possível encerrar agora." seguido do motivo |

Mensagens planejadas para cada erro: `../requisitos/10-catalogo-de-erros.md`.
