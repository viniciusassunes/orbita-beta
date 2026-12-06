# 02 · Monitoramento e incidentes

> **Para que serve:** dizer o que observar com o sistema no ar e o que fazer quando algo falha.
> **Quem lê:** operação e suporte.
> **Referência:** ISO/IEC 20000-1 (só nomes de seção) · gestão de incidentes

## O que observar
| Sinal | Normal | Atenção |
|---|---|---|
| O leitor responde | dentro do tempo máximo de espera | E01 repetido |
| A tela mostra a solicitação | e-mail mais recente com palavra-chave | "Nenhuma solicitação encontrada." quando há e-mail na caixa |
| A caixa fica igual | nada apagado, movido ou marcado | qualquer mudança feita pelo sistema (fere RN-03) |
| A resposta abre no serviço de e-mail | na conta que responde, já preenchida | abre em outra conta (R-11) ou não abre (E06, R-12) |

Sem insumo: o sistema não tem monitoramento automático nem registro de uso. No MVP, a observação é manual, por quem usa a tela.

## O que fazer em cada erro
| Erro | Primeira ação | Se continuar |
|---|---|---|
| E01 · leitor não responde | Clicar em "Buscar solicitação" de novo. | Verificar se o leitor está publicado e ativo. |
| E02 · leitor não configurado | Preencher o endereço do leitor na configuração do ambiente. | — |
| E03 · lista de palavras-chave vazia | Preencher a lista na configuração. | — |
| E04 · resposta inválida | Clicar em "Buscar solicitação" de novo. | Verificar a versão publicada do leitor. |
| E05 · resposta vazia | Escrever a resposta e clicar de novo em "Responder via e-mail". | — |
| E06 · nova aba bloqueada | Permitir novas abas (janelas pop-up) no navegador e clicar de novo. | Verificar a configuração do navegador. |
| Resposta abre na conta errada | Entrar na conta que responde, no mesmo navegador, e clicar de novo. Não enviar pela conta errada. | Conferir a configuração "conta que responde" (R-11). |
| E-mail esperado não aparece | Conferir se ele tem palavra-chave (RN-01) e se é o mais recente (RN-04). | Ver `../usuario/02-perguntas-frequentes.md`. |

## Níveis de suporte
Sem insumo: ainda não há equipe de suporte nem acordo de nível de serviço. Serão definidos com a ida à produção.
