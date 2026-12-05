# 06 · Visão de fluxo

> **Para que serve:** mostrar o caminho técnico do e-mail, do Gmail até a tela.
> **Quem lê:** devs.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · ponto de vista Fluxo

![Figura 4 — Fluxograma do e-mail, do Gmail até a tela](img/visao-fluxo.svg)

**Figura 4 — Fluxograma do e-mail, do Gmail até a tela.**
Fonte: gerado no Gemini, 05/12/2026.
Pendente: a figura não tem os passos 10 e 11 (buscar de novo e voltar).

1. O solicitante envia um e-mail para a caixa Gmail de teste.
2. O usuário abre `entrada.html` e clica no atalho Solicitação.
3. `solicitacao.html` carrega `config.js` e `app.js`; `buscarSolicitacao` faz a primeira busca.
4. `app.js` lê `leitorUrl`:
   - vazio → usa o exemplo fictício e vai para o passo 8;
   - preenchido → injeta um `<script>` com `?callback=orbita_cb_<hora>`.
5. O leitor (`doGet`) busca até 20 conversas em `in:inbox`.
6. Para cada conversa, pega a primeira mensagem. Se o assunto e o corpo não tiverem palavra-chave, ela é descartada e não sai do Google.
7. O leitor devolve `callback({ gerado_em, itens })`.
8. A tela mostra o primeiro item (o mais recente): assunto, remetente, data, destinatário e corpo.
9. Sem itens → "Nenhum e-mail recebido." Sem resposta em 20 s ou com erro → aviso de erro.
10. O usuário clica em "Buscar solicitação": `buscarSolicitacao` desativa o botão ("Buscando…"), repete os passos 4 a 9 sem recarregar a página e troca o conteúdo inteiro da área do e-mail (RF-08).
11. O logo e a seta de voltar levam de volta a `entrada.html` (RF-05).

Estado de prova: ver `../requisitos/07-verificacao-e-evidencias.md`.
