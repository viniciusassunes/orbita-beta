# 07 · Verificação e evidências

> **Para que serve:** registrar como cada requisito é provado e em que estado está.
> **Quem lê:** design, desenvolvimento, qualidade e operação.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção)

Regra do projeto: código só vale depois de rodar.

## Critério de pronto [IA>U]
Vale para toda peça do sistema (código e telas) e para a documentação. Uma peça só está **pronta** quando:
1. Faz o que o requisito pede (RF ou RN ligado a ela).
2. Rodou de verdade e tem prova (tela, trecho ou contagem). Na documentação, a prova é a ligação com o que existe.
3. Segue a convenção de código (ADR-06).
4. A documentação está atualizada, e o "pendente" foi retirado onde virou fato.
5. A decisão está registrada em ADR, se houve.
6. O PAINEL está atualizado.
7. Está no repositório, sem dado sensível.

## Provas por requisito
Como cada teste foi feito no protótipo, com as ferramentas: `../prototipo/03-testes-realizados.md`.

| Requisito | Método | Evidência | Estado |
|---|---|---|---|
| RF-01 | demonstração com o leitor real | T-01 | comprovado (05/12/2026) |
| RF-02 | demonstração com e-mail com e sem palavra-chave | T-02 | comprovado (05/12/2026) |
| RF-03 | pedir os e-mails ao leitor pelo canal de entrega | T-01 | comprovado (05/12/2026) |
| RF-04 | abrir a Solicitação com o leitor configurado | T-01 | comprovado (05/12/2026) |
| RF-05 | navegação manual: atalho da capa, logo e seta de voltar | — | pendente |
| RF-06 | leitor fora do ar ou caixa sem palavra-chave | — | pendente |
| RF-07 | leitor não configurado | — | pendente |
| RF-08 | clicar em "Buscar solicitação" no modo exemplo e com o leitor configurado | T-03 | comprovado (05/12/2026) |
| RF-08 · teste de leitura | apagar ou arquivar na caixa o e-mail que está na tela e clicar em "Buscar solicitação" | T-04 | comprovado (05/12/2026) |
| RN-04 · ordem cronológica | dois e-mails com palavra-chave e uma resposta no mais antigo; a tela mostra o de mensagem original mais nova | T-07 | comprovado (05/12/2026, versão 1) |
| RF-01 · busca restrita | e-mail com palavra-chave mais antigo que outros sem palavra-chave, com a quantidade por busca reduzida | T-08 | comprovado (05/12/2026, versão 1) |
| RN-06 | deixar a lista de palavras-chave vazia; filtrar com a lista vinda da configuração | T-06 (lista vazia mostra o aviso) e T-02b (filtro vindo da configuração) | comprovado (05/12/2026) |
| RNF-02, RNF-04, RNF-06, RNF-08, RNF-15 | inspeção | — | pendente |
| RNF-09 | RNF-10 a RNF-14 atendidos | — | pendente |
| RNF-10 | medição de contraste das cores dos tokens (`../design/05-design-system.md`) | — | pendente |
| RNF-11 | navegação manual só com teclado | — | pendente |
| RNF-12 | teste com leitor de tela | logo com nome acessível na capa; área do e-mail anunciada e marcada como ocupada durante a busca | parcial: existe no código, falta testar com leitor de tela |
| RNF-13 | zoom de 200% no navegador | — | pendente |
| RNF-14 | inspeção do código | idioma pt-BR declarado na capa e na tela | existe no código, não avaliado |
