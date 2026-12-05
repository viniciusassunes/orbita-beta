# 04 · Fluxos de tela

> **Para que serve:** mostrar a tela do sistema, a capa, a navegação entre elas e os estados da tela.
> **Quem lê:** designers e devs.
> **Referência:** ISO 9241-210 (só nomes de seção)

## Tela e capa
O sistema tem uma tela só, a Solicitação. A Entrada é capa (ADR-08).

| Peça | Tipo | Arquivo | Conteúdo |
|---|---|---|
| Entrada | capa | `entrada.html` | Logo, frase "A cada movimento, caminhos se encontram." e o atalho Solicitação. |
| Solicitação | tela | `solicitacao.html` | Link "← ÓRBITA" e o cartão do e-mail. |

## Navegação
Entrada → (atalho Solicitação) → Solicitação → (← ÓRBITA) → Entrada.

## Estados da Solicitação
| Estado | O que aparece |
|---|---|
| Com e-mail | Cartão com rótulo, avatar com iniciais e os campos do dicionário de dados (`../requisitos/09-dicionario-de-dados.md`). |
| Sem e-mail | "Nenhum e-mail recebido." |
| Erro | Aviso "Não foi possível ler os e-mails agora." e o motivo. |
| Carregando | Pendente: não existe; a tela fica só com o link de voltar. |

![Figura 5 — Fluxo de telas](img/fluxo-de-telas.svg)

**Figura 5 — Fluxo de telas.** A Entrada aparece como capa; a única tela do sistema é a Solicitação.
Fonte: gerado no Gemini, 05/12/2026.
