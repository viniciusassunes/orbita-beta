# 05 · Design system

> **Para que serve:** registrar os tokens e os componentes visuais do sistema.
> **Quem lê:** design e desenvolvimento.
> **Referência:** ISO 9241-210 (só nomes de seção)

Aqui ficam o design: valores, uso, componentes e estados. Como isso vira código no protótipo (nomes de variáveis, classes e arquivos) está em `../prototipo/02-implementacao-tecnica.md`, seção "Design system no código".

## Cores
| Token | Valor | Uso |
|---|---|---|
| Fundo | #EDF0F6 | Fundo neumórfico claro de todas as telas. |
| Texto | #081F5C | Texto principal, azul-escuro. |
| Texto secundário | #3A4A78 | Rótulos, metadados e textos de apoio. |
| Destaque | #334EAC | Ícones e elementos de destaque. |
| Sucesso (fundo) | #DCEFE3 | Fundo de selo ou mensagem de sucesso. |
| Sucesso (texto) | #14532D | Texto sobre o fundo de sucesso. |
| Aviso | #E4EAF7 | Fundo das mensagens de aviso e erro. |
| Sombra escura | #C8CFDD | Lado escuro do relevo. |
| Sombra clara | #FAFBFE | Lado claro do relevo. |

## Tipografia
| Token | Valor | Uso |
|---|---|---|
| Fonte base | fonte do sistema operacional, sem serifa | Todo o texto corrido. |
| Fonte da marca | fonte da marca, peso leve (a do protótipo está em `../prototipo/01-correspondencia.md`) | Frase da Entrada e botão "Buscar solicitação". |
| Tamanhos 1 a 6 | 12, 14, 16, 17, 26 e 34 px | De rótulo a título. |
| Botão | 24 px | Texto do botão, com altura próxima à do título do cartão. |
| Frase da capa | 30,2 px, entrelinha 1,05, deslocamento 0,077 em | Grid da capa: o topo da 1ª linha e a base da 2ª alinham com o topo e a base das letras do logo. |

## Espaçamentos
| Token | Valores |
|---|---|
| Espaços 1 a 11 | 4, 6, 8, 12, 16, 20, 24, 28, 32, 40 e 56 px. Margens e respiros. |

## Ícones e logo
| Token | Valor | Uso |
|---|---|---|
| Ícone padrão | 28 px | Envelope do atalho. Ícones em traço fino. |
| Ícone de voltar | 32 px | Seta fina de voltar. |
| Ícone do botão | 24 px | Lupa do botão "Buscar solicitação". |
| Logo do topo | 120 px de largura | Logo no canto superior esquerdo da Solicitação. |

## Forma
| Token | Valor | Uso |
|---|---|---|
| Raio | 20 px | Cartões e botão. |
| Raio pequeno | 12 px | Elementos menores. |
| Sombra elevada | relevo de 8 px com desfoque de 20 px, escura embaixo à direita e clara em cima à esquerda | Cartões em relevo. |
| Sombra pressionada | relevo interno de 4 px com desfoque de 10 px | Clique do atalho e do botão. |

## Componentes
| Tipo | Componente | Descrição e estados |
|---|---|---|
| Elementos simples | Logo do topo | Logo pequeno no topo da Solicitação; leva à capa. |
| | Voltar | Seta fina; leva à capa. |
| | Marca | Logo e frase lado a lado na capa. |
| | Logo | Logo grande da capa. |
| | Frase | Frase da capa, na fonte da marca. |
| | Vazio | Mensagem quando não há solicitação. |
| | Aviso | Mensagem de erro ou de aviso. |
| Componentes | Botão | Ícone de lupa e texto. Estados: normal, pressionado e desativado ("Buscando…"). |
| | Barra | Voltar e "Buscar solicitação" na mesma linha. |
| | Atalho | Cartão da capa com cabeçalho, ícone, título e texto. Estado pressionado no clique. |
| | Cartão | Superfície em relevo. |
| Bloco da tela | Solicitação | Rótulo, título (assunto), remetente com avatar, metadados (data e destinatário) e corpo. |
| Layout | Página | Página comum e variação de capa. |
| Capa e tela | Entrada (capa), Solicitação (tela) | |

Convenção de nomes: princípio no ADR-06 (`../arquitetura/08-decisoes-e-justificativas.md`).
