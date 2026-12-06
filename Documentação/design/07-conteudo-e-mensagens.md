# 07 · Conteúdo e mensagens

> **Para que serve:** reunir todos os textos que o usuário vê ou ouve, para design, desenvolvimento e suporte usarem as mesmas palavras.
> **Quem lê:** design, desenvolvimento e suporte.
> **Referência:** ISO 9241-210 (só nomes de seção)

## Tom de voz
Sem insumo: não há guia de marca nem pesquisa com usuários (ADR-13). Por enquanto, frases curtas, no presente, em pt-BR.

Regra dos avisos [U] 06/12/2026: todo aviso diz ao usuário o que aconteceu, em linguagem de usuário (sem termos internos como "palavra-chave" ou "busca"). O detalhe técnico, quando houver, vai numa linha pequena embaixo, para quem dá suporte.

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
| Sem solicitação | "Nenhuma solicitação encontrada." |
| Erro | "Não foi possível ler os e-mails agora." seguido do motivo |
| Logo do topo · nome acessível | "ÓRBITA, ir para a capa" |
| Seta de voltar · nome acessível | "Voltar para a capa" |

## Motivos de erro (hoje)
| Situação | Motivo mostrado |
|---|---|
| Leitor não responde no tempo máximo | "O leitor não respondeu em [tempo máximo de espera] segundos." (o número é o tempo máximo de espera do ambiente; valor do protótipo em `../prototipo/01-correspondencia.md`) |
| Endereço do leitor não abre | "Não consegui abrir o endereço do leitor." |
| Lista de palavras-chave vazia (E03) | Sozinho, sem o texto de erro antes, em duas linhas. Principal: "Nenhuma solicitação identificada: o sistema ainda não tem critérios para reconhecer e-mails de solicitação." Linha pequena: "A busca ainda não tem palavras-chave. Peça ao responsável pelo sistema para cadastrar pelo menos uma." [IA>U] 06/12/2026 |

## Resposta (versão 2)
| Lugar | Texto |
|---|---|
| Botão · abrir | "Responder solicitação" |
| Caixa · rótulo | "Resposta" |
| Aviso de para e assunto | "Para: [endereço do remetente] · Assunto: [assunto da resposta]. Ao clicar em "Responder via e-mail", o seu e-mail abre numa nova aba com a resposta pronta. Confira e envie por lá." |
| Botão · abrir o e-mail | "Responder via e-mail" [U] 06/12/2026 (antes "Enviar resposta": o botão não envia, só abre o e-mail) |
| Botão · cancelar | "Cancelar" |
| Resposta vazia (E05) | "Escreva a resposta antes de enviar." [IA>U] 06/12/2026 |
| Aberta no e-mail (informação em destaque) | "A resposta foi aberta numa nova aba do e-mail. Confira e envie por lá." [IA] |
| Botão · marcar | "Marcar como respondida" [IA>U] 06/12/2026 |
| Marcada (sucesso) | "Solicitação marcada como respondida." [IA>U] 06/12/2026 |
| Aba bloqueada (E06) | "Não foi possível abrir o e-mail. Permita novas abas neste navegador e tente de novo." [IA] |
| Seção · nome acessível | "Responder solicitação" |

Mensagens planejadas para cada erro: `../requisitos/10-catalogo-de-erros.md`.
