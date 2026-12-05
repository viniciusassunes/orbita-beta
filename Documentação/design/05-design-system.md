# 05 · Design system

> **Para que serve:** registrar os tokens e os componentes que existem no `estilo.css`.
> **Quem lê:** designers e devs.
> **Referência:** Atomic Design (átomos, moléculas, organismos, templates, páginas)

Fonte da verdade dos valores: `Protótipo/assets/css/estilo.css` (`:root`). Aqui ficam só os nomes e o uso.

## Tokens
| Grupo | Tokens | Uso |
|---|---|---|
| Cores | `--cor-fundo`, `--cor-texto`, `--cor-texto-2`, `--cor-azul`, `--cor-verde`, `--cor-verde-texto`, `--cor-aviso`, `--cor-sombra-escura`, `--cor-sombra-clara` | Fundo neumórfico claro, texto azul-escuro, destaque azul. |
| Fontes | `--fonte-base` (fonte do sistema), `--fonte-marca` (Monument Extended Light) | A da marca só na frase da Entrada. |
| Tamanhos | `--fonte-tamanho-1` a `-6` | De rótulo a título. |
| Espaços | `--espaco-1` a `-11` | Margens e respiros. |
| Forma | `--raio`, `--raio-pequeno`, `--sombra-elevada`, `--sombra-pressionada` | Cartões em relevo e o clique do atalho. |

## Componentes
| Nível | Componente (classe BEM) |
|---|---|
| Átomos | `logo` / `logo__imagem`, `frase`, `voltar`, `vazio`, `aviso` |
| Moléculas | `atalho` (`atalho__titulo`, `atalho__texto`), `cartao` |
| Organismos | `solicitacao` (`__rotulo`, `__titulo`, `__remetente`, `__avatar`, `__meta`, `__corpo`) |
| Templates | `pagina`, `pagina--estreita` |
| Páginas | Entrada (capa), Solicitação (tela) |

Convenção de nomes: ver ADR-06 em `../arquitetura/08-decisoes-e-justificativas.md`.
