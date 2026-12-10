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
| Sucesso (fundo) | #DCEFE3 | Fundo de selo ou mensagem de sucesso (confirmação da resposta). |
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
| Botão | 20 px | Texto dos botões. Era 24 px; reduzido no ajuste visual da versão 3 [U] 06/12/2026. |
| Frase da capa | 30,2 px, entrelinha 1,05, deslocamento 0,077 em | Grid da capa: o topo da 1ª linha e a base da 2ª alinham com o topo e a base das letras do logo. |

## Espaçamentos
| Token | Valores |
|---|---|
| Espaços 1 a 11 | 4, 6, 8, 12, 16, 20, 24, 28, 32, 40 e 56 px. Margens e respiros. |

## Ícones e logo
| Token | Valor | Uso |
|---|---|---|
| Ícone padrão | 28 px | Envelope do atalho. Ícones em traço fino. |
| Ícone de voltar | 28 px | Seta fina de voltar, dentro de um círculo de 56 px (versão 3). |
| Ícone do botão | 20 px | Lupa do botão "Buscar solicitação" e seta de responder do botão "Responder solicitação" (era 24 px; versão 3). A seta de responder sobe 2 px para alinhar ao texto [U] 06/12/2026. |
| Ícone da faixa de entrega | 32 px | Pessoa + sinal: relógio (aguardando), ✓ (validada), ✕ (contestada). Traço fino, na cor de destaque (na validada, na cor de texto de sucesso). Desenho base enviado pelo dono do projeto [U]; ✓ e ✕ no mesmo traço [IA>U]. |
| Logo | cor de texto (#081F5C) | Logo da capa e do topo, na mesma cor dos títulos. Parece mais claro por ter traço fino. |
| Logo do topo | 120 px de largura | Logo no canto superior esquerdo da Solicitação. |

## Forma
| Token | Valor | Uso |
|---|---|---|
| Raio | 20 px | Cartões e botões. |
| Raio pequeno | 12 px | Elementos menores. |
| Sombra elevada | relevo de 8 px com desfoque de 20 px, escura embaixo à direita e clara em cima à esquerda | Cartões em relevo. |
| Sombra pressionada | relevo interno de 4 px com desfoque de 10 px | Clique do atalho e do botão; fundo da caixa de texto. |
| Altura mínima da caixa de texto | 180 px | Caixa de texto da resposta (o usuário pode aumentar na vertical). |

## Componentes
| Tipo | Componente | Descrição e estados |
|---|---|---|
| Elementos simples | Logo do topo | Logo pequeno no topo da Solicitação; leva à capa. |
| | Voltar | Seta fina dentro de um círculo de 56 px com fundo de aviso; leva à capa (versão 3). |
| | Marca | Logo e frase lado a lado na capa. |
| | Logo | Logo grande da capa. |
| | Frase | Frase da capa, na fonte da marca. |
| | Vazio | Mensagem quando não há solicitação. |
| | Aviso | Mensagem de erro ou de aviso. Pode ter duas linhas: a principal, para o usuário, e uma linha pequena, em texto secundário e no menor tamanho, com a informação técnica (E03). |
| Componentes | Botão | Texto, com ícone opcional antes (lupa em "Buscar solicitação", seta de responder em "Responder solicitação"). Estados: normal, pressionado e desativado ("Buscando…"). |
| | Botão largo | Variação do botão com a largura do cartão e conteúdo centralizado. Usado em "Responder solicitação". |
| | Botão secundário | Variação do botão com texto na cor de texto secundário. Usado em "Cancelar" e "Encerrar e voltar ao início". |
| | Informação | Próximo passo em destaque: fundo de aviso, texto principal, borda esquerda de 6 px na cor de destaque, tamanho 4, negrito, sinal ↗ antes. Usada depois de "Responder via e-mail". |
| | Sucesso | Ação concluída: fundo de sucesso, texto de sucesso, tamanho 4, negrito, sinal ✓ antes. Usada em "Marcar como enviada". Informação e sucesso nunca usam o mesmo estilo. |
| | Caixa de texto | Campo de várias linhas em relevo interno, com rótulo visível. Estados: normal, com foco e inválido (E05). |
| | Barra | Voltar (alinhado à borda esquerda do conteúdo) e "Buscar solicitação" (alinhado à borda direita) na mesma linha. |
| | Faixa de entrega | Fundo de aviso (ou de sucesso, na validada), raio pequeno, sem borda; ícone à esquerda e, ao lado, a frase principal (tamanho 4, negrito) e a linha pequena (tamanho 2, texto secundário). Estados: aguardando, validada, contestada (versão 3). |
| | Atalho | Cartão da capa com cabeçalho, ícone, título e texto. Estado pressionado no clique. |
| | Cartão | Superfície em relevo. |
| Bloco da tela | Solicitação | Rótulo, título (assunto), remetente com avatar, metadados (data e destinatário) e corpo. |
| | Resposta | Abaixo do cartão: botão largo "Responder solicitação"; aberto, rótulo, aviso de para e assunto, caixa de texto, situação, os botões "Responder via e-mail", "Marcar como enviada" (depois de abrir o e-mail), "Cancelar", "Complementar resposta" e "Encerrar e voltar ao início" (depois de marcar; RN-22) (o texto dos botões não quebra; se faltar espaço, o botão desce de linha), informação e sucesso (versão 2). |
| Layout | Página | Página comum e variação de capa. |
| Capa e tela | Entrada (capa), Solicitação (tela) | |

Convenção de nomes: princípio no ADR-06 (`../arquitetura/08-decisoes-e-justificativas.md`).
