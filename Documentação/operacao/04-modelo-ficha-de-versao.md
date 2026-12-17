# 04 · Modelo da ficha de versão

> **Para que serve:** registrar uma versão em uma página só (ADR-19). Copie este modelo para `versoes/vN.md` e preencha. O que não tiver insumo fica "sem insumo ainda".
> **Quem lê:** todas as frentes.
> **Referência:** ISO/IEC 20000-1 (só nomes de seção) · gestão de mudanças e liberação

# Versão N · [nome curto]
Estado: planejada | em construção | fechada · Data: dd/mm/aaaa · Commit: —

## O que entrega
- Uma linha por peça nova. Termos exatos, sem ferramenta na parte neutra.

## Regras e requisitos novos
| ID | Texto | Origem |
|---|---|---|
| RN-xx / RF-xx | | [U] / [IA] / [IA>U] |

- Termos novos (glossário): termo, termo. O glossário recebe só estas linhas [U] 17/12/2026.

## Diagrama da versão
- Figura: `img/vN-fluxo.svg`.
- Tipo de diagrama livre, escolhido pela informação. Leitura obrigatória: a história inteira, com entrada, processamento e saída (sem precisar escrever esses nomes).
- Novo nesta versão: azul-escuro #08427B e azul-médio #3B79B8. Já existia: cinza #7F8790, só para dar contexto.
- Paleta e sanitização: as da instrução 12 do projeto.

## Testes
| ID | O que prova | Resultado |
|---|---|---|
| T-xx | | a executar / passou / falhou |

## Descobertas e riscos
- Uma linha por descoberta do ambiente de teste ou risco novo (R-xx).

## Como foi feito no protótipo
- Arquivos mexidos e o que mudou, em uma linha cada.

## Fica para depois
- O que foi visto e adiado.
