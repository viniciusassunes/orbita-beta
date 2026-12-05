# 08 · Rastreabilidade

> **Para que serve:** ligar cada regra ao requisito, à peça que o implementa e à verificação.
> **Quem lê:** devs e designers.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção)

| Regra | Requisito | Componente / tela | Verificação |
|---|---|---|---|
| RN-03 | RF-01 | Leitor · `lerCaixa_` | `07` · RF-01 |
| RN-01, RN-02, RN-05 | RF-02 | Leitor · `tem_palavra_`, `normalizar_`, `PALAVRAS_CHAVE` | `07` · RF-02 |
| RN-05 | RF-03 | Leitor · `doGet` | `07` · RF-03 |
| RN-04 | RF-04 | Tela Solicitação · `mostrarSolicitacao` · dicionário de dados (`09`) | `07` · RF-04 |
| — | RF-05 | Capa (Entrada) · atalho; tela Solicitação · logo do topo e seta de voltar | `07` · RF-05 |
| — | RF-06 | Tela Solicitação · `mostrarVazio`, `mostrarErro`, `carregarEmails` | `07` · RF-06 |
| — | RF-07 | Tela Solicitação · `carregarEmails`, `config.js` | `07` · RF-07 |
| RN-04 | RF-08 | Tela Solicitação · botão `buscar` · `buscarSolicitacao` | `07` · RF-08 |

Componentes: ver `../arquitetura/05-visao-componentes.md`.
