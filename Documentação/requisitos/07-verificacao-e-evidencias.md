# 07 · Verificação e evidências

> **Para que serve:** registrar como cada requisito é provado e qual é a prova.
> **Quem lê:** devs e designers.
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
7. Subiu para o GitHub, sem dado sensível.

## Provas por requisito

| Requisito | Método | Evidência | Estado |
|---|---|---|---|
| RF-01 | demonstração com o leitor real | a tela mostrou o e-mail de teste mais recente, lido da caixa de teste (05/12/2026, junto com o RF-04) | comprovado (05/12/2026) |
| RF-02 | demonstração com e-mail com e sem palavra-chave | com palavra-chave: o e-mail de teste apareceu; sem palavra-chave: o e-mail não apareceu e a tela mostrou "Nenhum e-mail recebido." (teste do dono do projeto com a caixa de teste, 05/12/2026) | comprovado (05/12/2026) |
| RF-03 | chamar o link `/exec` pela tela | a tela recebeu os e-mails do leitor por JSONP (05/12/2026, junto com o RF-04) | comprovado (05/12/2026) |
| RF-04 | abrir a Solicitação com o leitor configurado | a tela mostrou o e-mail de teste mais recente, com os campos do dicionário de dados, lido da caixa de teste pelo leitor real (05/12/2026) | comprovado (05/12/2026) |
| RF-05 | navegação manual: atalho da capa, logo e seta de voltar | — | pendente |
| RF-06 | leitor fora do ar ou caixa sem palavra-chave | — | pendente |
| RF-07 | `leitorUrl` vazio | — | pendente |
| RF-08 | clicar em "Buscar solicitação" no modo exemplo e com o leitor configurado | com o leitor de teste e no modo exemplo: o botão desativa, mostra "Buscando…", troca o cartão inteiro (sem acumular) e volta a "Buscar solicitação" (navegador, 05/12/2026) | comprovado (05/12/2026) |
| RF-08 · teste de leitura | apagar ou arquivar no Gmail o e-mail que está na tela e clicar em "Buscar solicitação" | o e-mail apagado sumiu da tela, que passou a mostrar "Nenhum e-mail recebido." (teste do dono do projeto com a caixa de teste, 05/12/2026) | comprovado (05/12/2026) |
| RNF-01 a RNF-08 | inspeção | — | pendente |
| RNF-09 | RNF-10 a RNF-14 atendidos | — | pendente |
| RNF-10 | medição de contraste das cores do `estilo.css` | — | pendente |
| RNF-11 | navegação manual só com teclado | — | pendente |
| RNF-12 | teste com leitor de tela | logo: `aria-label="ÓRBITA"` em `entrada.html` | parcial: a área do e-mail tem `aria-live="polite"` e `aria-busy` (RF-08), falta testar com leitor de tela |
| RNF-13 | zoom de 200% no navegador | — | pendente |
| RNF-14 | inspeção do código | `lang="pt-BR"` em `entrada.html` e `solicitacao.html` | existe no código, não avaliado |
