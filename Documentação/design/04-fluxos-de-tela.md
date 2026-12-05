# 04 · Fluxos de tela

> **Para que serve:** mostrar a tela do sistema, a capa, a navegação entre elas e os estados da tela.
> **Quem lê:** design e desenvolvimento.
> **Referência:** ISO 9241-210 (só nomes de seção)

## Tela e capa
O sistema tem uma tela só, a Solicitação. A Entrada é capa (ADR-08).

| Peça | Tipo | Conteúdo |
|---|---|---|
| Entrada | capa | Logo e frase "A cada movimento, caminhos se encontram." lado a lado, e o atalho Solicitação (ícone de envelope e o texto "Solicitação recebida via e-mail."). |
| Solicitação | tela | Logo da Órbita no canto superior esquerdo e seta de voltar (os dois levam à capa), botão "Buscar solicitação" com lupa e o cartão do e-mail. |

## Navegação
Entrada → (atalho Solicitação) → Solicitação → (logo ou seta de voltar) → Entrada.
Na Solicitação, o botão "Buscar solicitação" busca o e-mail mais recente de novo, sem sair da tela (RF-08).

## Estados da Solicitação
| Estado | O que aparece |
|---|---|
| Com e-mail | Cartão com rótulo, avatar com iniciais e os campos do dicionário de dados (`../requisitos/09-dicionario-de-dados.md`). |
| Sem solicitação | "Nenhuma solicitação encontrada." |
| Erro | Aviso de erro com o motivo (`../requisitos/10-catalogo-de-erros.md`). |
| Carregando | O botão mostra "Buscando…" e fica desativado; a área do e-mail fica marcada como ocupada para o leitor de tela. |

![Figura 2 — Fluxo de telas](img/fluxo-de-telas.svg)

**Figura 2 — Fluxo de telas.** A Entrada aparece como capa; a única tela do sistema é a Solicitação, com o botão "Buscar solicitação" e quatro estados.
Fonte: elaboração própria, 05/12/2026.

Textos exatos de cada estado: `07-conteudo-e-mensagens.md`.
