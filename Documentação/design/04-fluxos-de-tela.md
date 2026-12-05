# 04 · Fluxos de tela

> **Para que serve:** mostrar as telas, como se passa de uma a outra e os estados de cada uma.
> **Quem lê:** designers e devs.
> **Referência:** ISO 9241-210 (só nomes de seção)

## Telas
| Tela | Arquivo | Conteúdo |
|---|---|---|
| Entrada | `entrada.html` | Logo, frase "A cada movimento, caminhos se encontram" e o atalho Solicitação. |
| Solicitação | `solicitacao.html` | Link "← ÓRBITA" e o cartão do e-mail. |

## Navegação
Entrada → (atalho Solicitação) → Solicitação → (← ÓRBITA) → Entrada.

## Estados da Solicitação
| Estado | O que aparece |
|---|---|
| Com e-mail | Cartão com rótulo, assunto, avatar com iniciais, remetente, data, destinatário e corpo. |
| Sem e-mail | "Nenhum e-mail recebido." |
| Erro | Aviso "Não foi possível ler os e-mails agora." e o motivo. |
| Carregando | Pendente: não existe; a tela fica só com o link de voltar. |

![Figura 5 — Fluxo de telas](img/fluxo-de-telas.svg)

**Figura 5 — Fluxo de telas.**
Fonte: gerado no Gemini, 05/12/2026.
