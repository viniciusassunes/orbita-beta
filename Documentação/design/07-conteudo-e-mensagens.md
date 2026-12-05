# 07 · Conteúdo e mensagens

> **Para que serve:** reunir todos os textos que o usuário vê ou ouve, para design, desenvolvimento e suporte usarem as mesmas palavras.
> **Quem lê:** design, desenvolvimento e suporte.
> **Referência:** ISO 9241-210 (só nomes de seção)

## Tom de voz
Sem insumo: não há guia de marca nem pesquisa com usuários (ADR-13). Por enquanto, frases curtas, no presente, em pt-BR.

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
| Lista de palavras-chave vazia (E03) | "Nenhuma palavra-chave cadastrada. Cadastre ao menos uma palavra-chave para buscar as solicitações." (sozinho, sem o texto de erro antes) [U] 05/12/2026 |

Mensagens planejadas para cada erro: `../requisitos/10-catalogo-de-erros.md`.
