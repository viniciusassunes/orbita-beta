# 06 · Visão de fluxo

> **Para que serve:** mostrar o caminho da solicitação, da caixa até a tela, da tela até a resposta ao solicitante e de volta, com a confirmação de entrega.
> **Quem lê:** desenvolvimento, operação e suporte.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · ponto de vista Fluxo

![Figura 5 — Fluxo da solicitação, da caixa até a confirmação de entrega](img/visao-fluxo.svg)

**Figura 5 — Fluxo da solicitação, da caixa até a confirmação de entrega.**
Fonte: elaboração própria, 06/12/2026 (versão 3).

1. O solicitante envia um e-mail para a caixa de solicitações.
2. O usuário abre a capa (Entrada) e clica no atalho Solicitação.
3. A tela Solicitação lê a configuração do ambiente e faz a primeira busca.
4. A tela verifica se o leitor está configurado:
   - não → usa o exemplo fictício e vai para o passo 8;
   - sim → pede os e-mails ao leitor pelo canal de entrega, com o tempo máximo de espera.
5. O leitor pede à caixa só as conversas que tenham alguma palavra-chave, até a quantidade máxima por busca (RF-01; limitação em R-08 e R-09).
6. Para cada conversa, pega a primeira mensagem (a original). Se o assunto e o corpo não tiverem palavra-chave, ela é descartada e não sai do leitor (RN-01, confirmação final).
7. O leitor ordena os e-mails identificados pela data e hora da mensagem original, da mais nova para a mais antiga (RN-04), e devolve a lista.
8. Há e-mail? Sim → a tela mostra o mais recente: assunto, remetente, data, destinatário e corpo. Não → "Nenhuma solicitação encontrada." Sem resposta no tempo máximo ou com erro → aviso de erro (`../requisitos/10-catalogo-de-erros.md`).
9. O usuário clica em "Buscar solicitação": o botão fica desativado ("Buscando…"), os passos 4 a 8 se repetem sem recarregar a página e a área do e-mail é trocada inteira (RF-08).
10. O logo e a seta de voltar levam de volta à capa (RF-05).

## Resposta (versão 2)
11. Com uma solicitação na tela, aparece abaixo do cartão o botão "Responder solicitação" (RF-09).
12. O usuário clica: o botão some e abre a caixa de texto, com o foco nela e o aviso de para e assunto (RN-08).
13. O usuário escreve e clica em "Responder via e-mail". Resposta vazia (RN-07) → aviso E05 e volta ao passo 13.
14. A tela monta a resposta pela RN-08 e abre, em nova aba, a escrita do serviço de e-mail do usuário, na conta que responde (RF-10, I-04). Aba bloqueada → aviso E06, o texto fica.
15. A tela avisa que a resposta foi aberta e mostra "Marcar como enviada" (antes "Marcar como respondida"); o texto continua na caixa. O usuário confere e envia no serviço de e-mail, e a resposta chega ao solicitante.
16. O usuário clica em "Marcar como enviada": a tela mostra a mensagem de sucesso. Nada é gravado e dá para responder de novo (RF-11, RN-09).
17. "Cancelar" fecha a caixa e apaga o texto. "Buscar solicitação" fecha a seção e descarta o texto.

## Confirmação de entrega (versão 3)
18. No passo 14, a resposta já sai com a pergunta "Sua demanda foi entregue?" e os links Sim e Não no fim (RF-12, RN-12).
19. O solicitante clica em Sim ou Não: o serviço de e-mail dele abre a confirmação pronta para a caixa de solicitações, e ele envia.
20. Na próxima busca (passo 9), o leitor exclui as confirmações da busca de solicitações (RN-10), lê as confirmações à parte e liga cada uma à sua solicitação pelo código e pelo remetente (RN-11, RF-13).
21. A tela mostra, acima do cartão, a faixa de entrega: aguardando, validada ou contestada (RF-14).

Caminho técnico no protótipo: `../prototipo/02-implementacao-tecnica.md`. Estado de prova: `../requisitos/07-verificacao-e-evidencias.md`.
