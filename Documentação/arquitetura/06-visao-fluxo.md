# 06 · Visão de fluxo

> **Para que serve:** mostrar o caminho do e-mail, da caixa até a tela.
> **Quem lê:** desenvolvimento, operação e suporte.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · ponto de vista Fluxo

**Figura 4 — Fluxo do e-mail, da caixa até a tela.** Sem insumo ainda: a versão neutra desta figura ainda não foi gerada (ADR-14). A versão do protótipo está em `../prototipo/02-implementacao-tecnica.md`.

1. O solicitante envia um e-mail para a caixa de solicitações.
2. O usuário abre a capa (Entrada) e clica no atalho Solicitação.
3. A tela Solicitação lê a configuração do ambiente e faz a primeira busca.
4. A tela verifica se o leitor está configurado:
   - não → usa o exemplo fictício e vai para o passo 8;
   - sim → pede os e-mails ao leitor pelo canal de entrega, com o tempo máximo de espera.
5. O leitor lê a caixa, até a quantidade máxima por busca.
6. Para cada conversa, pega a primeira mensagem. Se o assunto e o corpo não tiverem palavra-chave, ela é descartada e não sai do leitor.
7. O leitor devolve a lista de e-mails identificados, o mais recente primeiro.
8. A tela mostra o mais recente: assunto, remetente, data, destinatário e corpo.
9. Sem e-mails → "Nenhum e-mail recebido." Sem resposta no tempo máximo ou com erro → aviso de erro (`../requisitos/10-catalogo-de-erros.md`).
10. O usuário clica em "Buscar solicitação": o botão fica desativado ("Buscando…"), os passos 4 a 9 se repetem sem recarregar a página e a área do e-mail é trocada inteira (RF-08).
11. O logo e a seta de voltar levam de volta à capa (RF-05).

Caminho técnico no protótipo: `../prototipo/02-implementacao-tecnica.md`. Estado de prova: `../requisitos/07-verificacao-e-evidencias.md`.
