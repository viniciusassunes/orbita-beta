# 04 · Fluxos de tela

> **Para que serve:** mostrar a tela do sistema, a capa, a navegação entre elas e os estados da tela.
> **Quem lê:** design e desenvolvimento.
> **Referência:** ISO 9241-210 (só nomes de seção)

## Tela e capa
O sistema tem uma tela só, a Solicitação. A Entrada é capa (ADR-08).

| Peça | Tipo | Conteúdo |
|---|---|---|
| Entrada | capa | Logo e frase "A cada movimento, caminhos se encontram." lado a lado, e o atalho Solicitação (ícone de envelope e o texto "Solicitação recebida via e-mail."). |
| Solicitação | tela | Logo da Órbita no canto superior esquerdo, sozinho. Na coluna de conteúdo: a barra com o botão redondo de voltar (à esquerda; logo e voltar levam à capa) e o botão "Buscar solicitação" com lupa (à direita); a faixa de entrega (versão 3); o cartão do e-mail; e, abaixo dele, a seção de resposta (versão 2). |

## Navegação
Entrada → (atalho Solicitação) → Solicitação → (logo ou seta de voltar) → Entrada.
Na Solicitação, o botão "Buscar solicitação" busca o e-mail mais recente de novo, sem sair da tela (RF-08).
Na Solicitação, "Responder via e-mail" abre o serviço de e-mail do usuário em nova aba; a tela Solicitação continua aberta (RF-10).

## Estados da Solicitação
| Estado | O que aparece |
|---|---|
| Com e-mail | Cartão com rótulo, avatar com iniciais e os campos do dicionário de dados (`../requisitos/09-dicionario-de-dados.md`). |
| Sem solicitação | "Nenhuma solicitação encontrada." |
| Erro | Aviso de erro com o motivo (`../requisitos/10-catalogo-de-erros.md`). |
| Carregando | O botão mostra "Buscando…" e fica desativado; a área do e-mail fica marcada como ocupada para o leitor de tela. |

![Figura 2 — Fluxo de telas](img/fluxo-de-telas.svg)

**Figura 2 — Fluxo de telas.** A Entrada aparece como capa; a única tela do sistema é a Solicitação, com o botão "Buscar solicitação", os quatro estados da área do e-mail, os estados da seção de resposta e os estados da faixa de entrega.
Fonte: elaboração própria, 06/12/2026 (versão 3).

## Estados da seção de resposta (versão 2)
Só existe no estado "Com e-mail" da Solicitação.

| Estado | O que aparece |
|---|---|
| Fechada | Botão "Responder solicitação", da largura do cartão, com ícone de responder. |
| Aberta | Rótulo "Resposta", conferência (De, Para e Assunto), caixa de texto (com o foco) e os botões "Responder via e-mail" e "Cancelar". |
| Resposta vazia | Aberta + aviso do E05; a caixa de texto fica marcada como inválida. |
| Aberta no e-mail | Aberta + informação em destaque, abaixo dos botões (fundo de aviso, borda na cor de destaque, sinal ↗): a resposta foi aberta numa nova aba. "Responder via e-mail" some; ficam "Marcar como enviada" e "Cancelar", com a linha pequena "Nova resposta liberada depois de "Marcar como enviada" ou "Cancelar"." (RN-22). O texto continua na caixa, só para leitura. [U] 06/12/2026: toda ação tem retorno visível. |
| Marcada como enviada | Mensagem de sucesso no lugar da informação (fundo de sucesso, sinal ✓). "Marcar como enviada" e "Cancelar" somem; aparecem "Complementar resposta", que reabre a caixa limpa para outra resposta (RN-09), e "Encerrar e voltar ao início" (RN-22). |
| Resposta encerrada | Depois de "Encerrar e voltar ao início": tela sem solicitação e sem a seção Resposta, só com "Buscar solicitação" e o aviso "Resposta encerrada. A resposta não foi gravada.", com a linha pequena "Para atuar de novo, clique em "Buscar solicitação"." (RN-22). A demanda não é encerrada. |
| Aba bloqueada | Aberta + aviso do E06; o texto continua na caixa. |

## Estados da faixa de entrega (versão 3)
Só existe no estado "Com e-mail" da Solicitação. Fica fora do cartão, acima dele, com a largura do cartão [U] 06/12/2026: o cartão mostra só o e-mail que chegou; a faixa mostra o resultado da resposta.

| Estado | O que aparece |
|---|---|
| Recebida (v4) | Antes da resposta da equipe: frase principal e linha pequena com a data e a hora do pedido. |
| Aguardando | Fundo de aviso, ícone pessoa + relógio na cor de destaque, frase principal e linha pequena. |
| Validada | Fundo de sucesso, ícone pessoa + ✓, frase principal e linha pequena com data e hora. |
| Contestada | Fundo de aviso, ícone pessoa + ✕ na cor de destaque, frase principal e linha pequena com data e hora. |
| Encerrada (v4) | Azul-escuro da marca, texto e ícone claros; vale acima de todas as outras (ficha `../operacao/versoes/v4.md`). |

Textos exatos de cada estado: `07-conteudo-e-mensagens.md`.
