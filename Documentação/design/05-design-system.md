# 05 · Design system

> **Para que serve:** registrar os tokens e os componentes visuais do sistema.
> **Quem lê:** design e desenvolvimento.
> **Referência:** ISO 9241-210 (só nomes de seção)

Aqui ficam só os nomes e o uso. Os valores ficam na folha de estilo do sistema; no protótipo, ver `../prototipo/02-implementacao-tecnica.md`.

## Tokens
| Grupo | Tokens | Uso |
|---|---|---|
| Cores | `--cor-fundo`, `--cor-texto`, `--cor-texto-2`, `--cor-azul`, `--cor-verde`, `--cor-verde-texto`, `--cor-aviso`, `--cor-sombra-escura`, `--cor-sombra-clara` | Fundo neumórfico claro, texto azul-escuro, destaque azul. |
| Fontes | `--fonte-base` (fonte do sistema), `--fonte-marca` (fonte da marca; a do protótipo está em `../prototipo/01-correspondencia.md`) | A da marca na frase da Entrada e no botão "Buscar solicitação" (`--botao-fonte-tamanho`). |
| Tamanhos | `--fonte-tamanho-1` a `-6` | De rótulo a título. |
| Frase da capa | `--frase-tamanho`, `--entrelinha-frase`, `--frase-deslocamento` | Grid da capa: o topo da 1ª linha e a base da 2ª alinham com o topo e a base das letras do logo. |
| Espaços | `--espaco-1` a `-11` | Margens e respiros. |
| Ícones | `--icone-tamanho`, `--icone-voltar-tamanho`, `--icone-botao-tamanho` | Ícones em SVG de traço fino: envelope do atalho, seta de voltar e lupa do botão. |
| Logo do topo | `--logo-topo-largura` | Logo no canto superior esquerdo da Solicitação. |
| Forma | `--raio`, `--raio-pequeno`, `--sombra-elevada`, `--sombra-pressionada` | Cartões em relevo e o clique do atalho. |

## Componentes
| Tipo | Componente (nome) |
|---|---|
| Elementos simples | `logo-topo` / `logo-topo__imagem` (link para a capa), `voltar` / `voltar__icone`, `marca` (logo e frase lado a lado; empilham em tela estreita), `logo` / `logo__imagem`, `frase`, `vazio`, `aviso` |
| Componentes | `botao` (`botao__icone`, `botao__texto`; estados `:active` e `:disabled`), `barra` (voltar e Buscar solicitação na mesma linha), `atalho` (`atalho__cabecalho`, `atalho__icone`, `atalho__titulo`, `atalho__texto`), `cartao` |
| Bloco da tela | `solicitacao` (`__rotulo`, `__titulo`, `__remetente`, `__avatar`, `__meta`, `__corpo`) |
| Layout | `pagina`, `pagina--capa` |
| Capa e tela | Entrada (capa), Solicitação (tela) |

Convenção de nomes: princípio no ADR-06 (`../arquitetura/08-decisoes-e-justificativas.md`); a convenção do protótipo está em `../prototipo/02-implementacao-tecnica.md`, seção "Convenção de código".
