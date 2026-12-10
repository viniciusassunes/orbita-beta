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
| RN-08 | RF-09 | Tela Solicitação · seção de resposta (botão "Responder solicitação", caixa de texto, "Cancelar") | `07` · RF-09 |
| RN-09 | RF-11 | Tela Solicitação · botão "Marcar como enviada", mensagem de sucesso e "Complementar resposta" (RN-22, ficha v6) | `07` · RF-11 |
| RN-12 | RF-12 | Tela Solicitação · resposta preparada (pergunta e links Sim/Não) | `07` · RF-12 |
| RN-03, RN-10, RN-11 | RF-13 | Leitor · leitura das confirmações e ligação à solicitação | `07` · RF-13, RN-10, RN-11 |
| RN-11 | RF-14 | Tela Solicitação · faixa de entrega | `07` · RF-14 |
| RN-03, RN-07, RN-08 | RF-10 | Tela Solicitação · "Responder via e-mail"; serviço de e-mail do usuário (`11`, I-04); configuração do ambiente (conta que responde) | `07` · RF-10, RN-07, RN-08, E06 |

Componentes: ver `../arquitetura/05-visao-componentes.md`. Funções e arquivos do protótipo: ver `../prototipo/02-implementacao-tecnica.md`.
