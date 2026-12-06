# 07 · Correspondências

> **Para que serve:** mostrar como os elementos de uma visão aparecem nas outras.
> **Quem lê:** design e desenvolvimento.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção)

| Contexto | Componentes | Fluxo | Requisitos |
|---|---|---|---|
| Solicitante | — (pessoa) | passos 1 e 15 (recebe a resposta) | — |
| Caixa de solicitações | — (externo, I-01) | passo 1 | — |
| Leitor | leitura da caixa, filtro por palavra-chave, ordenação, entrega | passos 5 a 7 | RF-01, RF-02, RF-03 |
| Tela e capa | Capa Entrada; tela Solicitação (carregar, mostrar, buscar de novo, responder); configuração do ambiente | passos 2 a 4, 8 a 14, 16 e 17 | RF-04 a RF-11 |
| Usuário | — | passos 2, 9, 10, 12, 13 e 15 a 17 | UC-01, UC-02 |
| Serviço de e-mail do usuário | — (externo, I-04) | passos 14 e 15 | RF-10 |

Ligação entre regras, requisitos e componentes: `../requisitos/08-rastreabilidade.md`. Ligação entre a documentação neutra e o protótipo: `../prototipo/01-correspondencia.md`.
