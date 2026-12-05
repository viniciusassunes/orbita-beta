# 07 · Correspondências

> **Para que serve:** mostrar como os elementos de uma visão aparecem nas outras.
> **Quem lê:** devs e designers.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção)

| Contexto | Componentes | Fluxo | Requisitos |
|---|---|---|---|
| Caixa Gmail de teste | — (externo) | passo 1 | — |
| Leitor | `doGet`, `lerCaixa_`, `tem_palavra_`, `normalizar_` | passos 5 a 7 | RF-01, RF-02, RF-03 |
| Telas no navegador | Capa Entrada; tela Solicitação (`app.js`: `carregarEmails`, `buscarSolicitacao`, `mostrarSolicitacao`; `config.js`) | passos 2 a 4 e 8 a 11 | RF-04 a RF-08 |
| Usuário | — | passos 2, 10 e 11 | UC-01 |

Ligação completa entre regras, requisitos e componentes: ver `../requisitos/08-rastreabilidade.md`.
