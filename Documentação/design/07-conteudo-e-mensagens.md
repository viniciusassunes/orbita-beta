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
- Texto de teste (o que se cola num campo durante um teste): `TESTE <ID> · <o que faz> · Espera: <o que deve acontecer>`. Ex.: "TESTE T-21 · abre o e-mail sem enviar · Espera: botão Marcar como respondida na tela".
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
| Botão · parado | "Buscar solicitação" |
| Botão · buscando | "Buscando…" |
| Cartão · rótulo | "Solicitação" |
| Cartão · sem assunto | "(sem assunto)" |
| Cartão · destinatário | "Para: …" |
| Sem solicitação | Principal: "Nenhuma solicitação encontrada." Linha pequena: "Nenhum e-mail da caixa tem palavra-chave cadastrada." [U] 09/12/2026 |
| Etiqueta CAU · sem número | "CAU: número não recebido" [U] 09/12/2026 (antes "CAU: registro não identificado"; regra na RF-21, ficha `../operacao/versoes/v6.md`) |
| Erro | "Não foi possível ler os e-mails agora." seguido do motivo |
| Logo do topo · nome acessível | "ÓRBITA, ir para a capa" |
| Seta de voltar · nome acessível | "Voltar para a capa" |

## Motivos de erro (hoje)
| Situação | Motivo mostrado |
|---|---|
| Leitor não responde no tempo máximo | "O leitor não respondeu em [tempo máximo de espera] segundos." (o número é o tempo máximo de espera do ambiente; valor do protótipo em `../prototipo/01-correspondencia.md`) |
| Endereço do leitor não abre | Sozinho, sem o texto de erro antes, em duas linhas. Principal: "A busca falhou: o leitor não pôde ser acessado." Linha pequena: "Causa comum: limite diário do serviço de e-mail. Tente de novo mais tarde." [U] 09/12/2026 |
| Lista de palavras-chave vazia (E03) | Sozinho, sem o texto de erro antes, em duas linhas. Principal: "Nenhuma solicitação identificada: o sistema ainda não tem critérios para reconhecer e-mails de solicitação." Linha pequena: "A busca ainda não tem palavras-chave. Peça ao responsável pelo sistema para cadastrar pelo menos uma." [IA>U] 06/12/2026 |

## Resposta (versão 2)
| Lugar | Texto |
|---|---|
| Botão · abrir | "Responder solicitação" |
| Caixa · rótulo | "Resposta" |
| Caixa · ajuda | "A resposta abre no e-mail da equipe, numa nova aba, para conferir e enviar." [U] 09/12/2026 |
| Aviso de para e assunto | "Para: [endereço do remetente] · Assunto: [assunto da resposta]. Ao clicar em "Responder via e-mail", o seu e-mail abre numa nova aba com a resposta pronta. Confira e envie por lá." |
| Botão · abrir o e-mail | "Responder via e-mail" [U] 06/12/2026 (antes "Enviar resposta": o botão não envia, só abre o e-mail) |
| Botão · cancelar | "Cancelar" |
| Resposta vazia (E05) | "Escreva a resposta antes de enviar." [IA>U] 06/12/2026 |
| Aberta no e-mail (informação em destaque) | "Resposta aberta numa nova aba do e-mail. O envio é feito por lá." [U] 09/12/2026 |
| Botão · marcar | "Marcar como enviada" [U] 09/12/2026 (antes "Marcar como respondida"; um nome só para a 1ª resposta e o complemento) |
| Resposta aberta · trava (RN-22) | Linha pequena abaixo do aviso azul, só com a resposta aberta: "Nova resposta liberada depois de "Marcar como enviada" ou "Cancelar"." [IA] 09/12/2026 (regra na ficha `../operacao/versoes/v6.md`) |
| Botão · encerrar e voltar (RN-22) | "Encerrar e voltar ao início" [U] 09/12/2026: aparece depois de "Marcar como enviada", fecha a operação de resposta e devolve a tela ao início (não encerra a demanda) |
| Resposta encerrada (RN-22) | Principal: "Resposta encerrada. Nada foi gravado." Linha pequena: "Para atuar de novo, clique em "Buscar solicitação"." [IA] 09/12/2026 |
| Botão · complementar (RN-22) | "Complementar resposta" [U] 09/12/2026: aparece depois de "Marcar como enviada" e reabre o formulário para outra resposta |
| Marcada (sucesso) | "Marcada como enviada só nesta tela. Nada foi gravado." [U] 09/12/2026 (antes "Marcada como respondida…") |
| Aba bloqueada (E06) | "Não foi possível abrir o e-mail. Permita novas abas neste navegador e tente de novo." [IA] |
| Seção · nome acessível | "Responder solicitação" |

## Entrega (versão 3)
| Lugar | Texto |
|---|---|
| Faixa · recebida (v4) | Principal: "Solicitação recebida. Resposta pendente." [U] 09/12/2026 Linha pequena: "Recebida em [data e hora]. A equipe ainda não respondeu." |
| Faixa · aguardando | Principal: "Aguardando a confirmação do solicitante." Linha pequena (v4): "Resposta enviada em [data e hora]. Falta o solicitante dizer se a demanda foi entregue." |
| Faixa · validada | Principal: "Entrega validada pelo solicitante." Linha pequena: "Validada em [data e hora]. O encerramento é feito na próxima verificação da caixa." [U] 09/12/2026 |
| Faixa · contestada | Principal: "O solicitante contestou a entrega." Linha pequena: "Contestada em [data e hora]." [U] 06/12/2026 |
| Aviso de para e assunto · acréscimo | " No fim do e-mail vai a pergunta "Sua demanda foi entregue?", com os links Sim e Não para o solicitante responder." [IA] |
| Fim da resposta (vai no e-mail) | "---", "Sua demanda foi entregue?", "Sim: [link]", "Não: [link]" (RN-12) |
| Confirmação · corpo Sim | "Sim, a minha demanda foi entregue." + "Envie este e-mail sem mudar o assunto" (RN-12) |
| Confirmação · corpo Não | "Não, a minha demanda não foi entregue." + "Envie este e-mail sem mudar o assunto" (RN-12) |

Por que "aguardando" não diz "resposta enviada": o Órbita ainda não sabe se a resposta saiu (nada é gravado; R-13). Quando o leitor enxergar a resposta da caixa na conversa, a frase pode virar "Resposta enviada. Aguardando a confirmação do solicitante." (backlog).

## Encerramento (versão 4)
| Lugar | Texto |
|---|---|
| Sucesso | "Demanda encerrada. E-mail com a justificativa enviado ao solicitante." [U] 09/12/2026 (o início "Demanda encerrada." não muda) |

Mensagens planejadas para cada erro: `../requisitos/10-catalogo-de-erros.md`.
