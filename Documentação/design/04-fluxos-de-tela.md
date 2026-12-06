# 04 · Fluxos de tela

> **Para que serve:** mostrar a tela do sistema, a capa, a navegação entre elas e os estados da tela.
> **Quem lê:** design e desenvolvimento.
> **Referência:** ISO 9241-210 (só nomes de seção)

## Tela e capa
O sistema tem uma tela só, a Solicitação. A Entrada é capa (ADR-08).

| Peça | Tipo | Conteúdo |
|---|---|---|
| Entrada | capa | Logo e frase "A cada movimento, caminhos se encontram." lado a lado, e o atalho Solicitação (ícone de envelope e o texto "Solicitação recebida via e-mail."). |
| Solicitação | tela | Logo da Órbita no canto superior esquerdo e seta de voltar (os dois levam à capa), botão "Buscar solicitação" com lupa, o cartão do e-mail e, abaixo dele, a seção de resposta (versão 2). |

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

**Figura 2 — Fluxo de telas.** A Entrada aparece como capa; a única tela do sistema é a Solicitação, com o botão "Buscar solicitação" e quatro estados.
Fonte: elaboração própria, 05/12/2026.

## Estados da seção de resposta (versão 2)
Só existe no estado "Com e-mail" da Solicitação.

| Estado | O que aparece |
|---|---|
| Fechada | Botão "Responder solicitação", da largura do cartão, com ícone de responder. |
| Aberta | Rótulo "Resposta", aviso de para quem e com que assunto vai sair, caixa de texto (com o foco) e os botões "Responder via e-mail" e "Cancelar". |
| Resposta vazia | Aberta + aviso do E05; a caixa de texto fica marcada como inválida. |
| Aberta no e-mail | Aberta + informação em destaque, abaixo dos botões (fundo de aviso, borda na cor de destaque, sinal ↗): a resposta foi aberta numa nova aba. Aparece o botão "Marcar como respondida". O texto continua na caixa. [U] 06/12/2026: toda ação tem retorno visível. |
| Marcada como respondida | Aberta no e-mail + mensagem de sucesso no lugar da informação (fundo de sucesso, sinal ✓). Os botões continuam ativos: dá para responder de novo (RN-09). |
| Aba bloqueada | Aberta + aviso do E06; o texto continua na caixa. |

A Figura 2 ainda não mostra a seção de resposta: será atualizada no fechamento da versão 2.

Textos exatos de cada estado: `07-conteudo-e-mensagens.md`.
