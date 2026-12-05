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
| RF-01 | demonstração (`testar` no Apps Script) | — | pendente (R-03) |
| RF-02 | demonstração com e-mail com e sem palavra-chave | — | pendente (R-03) |
| RF-03 | abrir o link `/exec` no navegador | — | pendente (R-03) |
| RF-04 | abrir a Solicitação com o leitor configurado | — | pendente (R-03) |
| RF-05 | navegação manual | — | pendente |
| RF-06 | leitor fora do ar ou caixa sem palavra-chave | — | pendente |
| RF-07 | `leitorUrl` vazio | — | pendente |
| RNF-01 a RNF-08 | inspeção | — | pendente |
