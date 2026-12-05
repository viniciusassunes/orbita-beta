# 08 · Rastreabilidade

> **Para que serve:** ligar cada regra ao requisito, à peça que o implementa e à verificação.
> **Quem lê:** produto, desenvolvimento e qualidade.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção)

| Regra | Requisito | Componente / tela | Verificação |
|---|---|---|---|
| RN-01, RN-03 | RF-01 | Leitor · leitura da caixa (busca restrita às palavras-chave) | `07` · RF-01, RF-01 · busca restrita |
| RN-01, RN-02, RN-05, RN-06 | RF-02 | Leitor · filtro por palavra-chave | `07` · RF-02, RN-06 |
| RN-05 | RF-03 | Leitor · entrega pelo canal de entrega | `07` · RF-03 |
| RN-04 | RF-04 | Leitor · ordenação; tela Solicitação · cartão do e-mail · dicionário de dados (`09`) | `07` · RF-04, RN-04 · ordem cronológica |
| — | RF-05 | Capa (Entrada) · atalho; tela Solicitação · logo do topo e seta de voltar | `07` · RF-05 |
| — | RF-06 | Tela Solicitação · avisos de vazio e de erro (`10`) | `07` · RF-06 |
| — | RF-07 | Tela Solicitação · modo exemplo; configuração do ambiente | `07` · RF-07 |
| RN-04 | RF-08 | Tela Solicitação · botão "Buscar solicitação" | `07` · RF-08 |

Componentes: ver `../arquitetura/05-visao-componentes.md`. Funções e arquivos do protótipo: ver `../prototipo/02-implementacao-tecnica.md`.
