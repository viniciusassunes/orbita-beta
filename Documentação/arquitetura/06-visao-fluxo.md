# 06 · Visão de fluxo

> **Para que serve:** mostrar o caminho do e-mail, da caixa até a tela.
> **Quem lê:** desenvolvimento, operação e suporte.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · ponto de vista Fluxo

![Figura 5 — Fluxo do e-mail, da caixa até a tela](img/visao-fluxo.svg)

**Figura 5 — Fluxo do e-mail, da caixa até a tela.**
Fonte: elaboração própria, 05/12/2026.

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

Caminho técnico no protótipo: `../prototipo/02-implementacao-tecnica.md`. Estado de prova: `../requisitos/07-verificacao-e-evidencias.md`.
