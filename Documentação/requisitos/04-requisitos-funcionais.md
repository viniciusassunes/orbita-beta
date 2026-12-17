# 04 · Requisitos funcionais

> **Para que serve:** listar o que o sistema faz, um requisito por linha.
> **Quem lê:** produto, design e desenvolvimento.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção)

| ID | O sistema deve… | Regra | Estado |
|---|---|---|---|
| RF-01 | buscar na caixa de solicitações só as conversas que tenham alguma palavra-chave, até a quantidade máxima de conversas por busca, pegando a primeira mensagem de cada conversa e o corpo até o tamanho máximo. Os dois limites são configuração do ambiente. | RN-01, RN-03 | construído (busca restrita: versão 1, comprovada, T-08) |
| RF-02 | identificar os e-mails pela palavra-chave e descartar os demais. | RN-01, RN-02, RN-05, RN-06 | construído (RN-06: construída e comprovada, T-06) |
| RF-03 | entregar os e-mails identificados à tela pelo canal de entrega (`11-interfaces-externas.md`, I-02). | RN-05 | construído |
| RF-04 | mostrar o e-mail identificado mais recente (definição exata em RN-04), com os campos do dicionário de dados (`09-dicionario-de-dados.md`). | RN-04 | construído (ordem cronológica: versão 1, comprovada, T-07) |
| RF-05 | levar o usuário da capa (Entrada) para a tela Solicitação e de volta. | — | construído |
| RF-06 | avisar quando não há e-mail ou quando o leitor falha ou não responde no tempo máximo de espera (`10-catalogo-de-erros.md`). | — | construído |
| RF-07 | mostrar um e-mail fictício de exemplo quando o leitor não está configurado no ambiente. | — | construído |
| RF-08 | ter um botão "Buscar solicitação" na tela Solicitação que busca de novo no leitor sem recarregar a página. Enquanto busca, mostra "Buscando…" e fica desativado; o novo conteúdo é anunciado ao leitor de tela. [U] | RN-04 | construído |
| RF-09 | mostrar, abaixo do cartão da solicitação, uma seção com um botão da largura do cartão: "Responder solicitação". O clique esconde o botão e abre uma caixa de texto (rótulo "Resposta", com foco nela), o aviso de para quem e com que assunto a resposta vai sair, e os botões "Responder via e-mail" e "Cancelar". "Cancelar" fecha a caixa, apaga o texto e devolve o foco ao botão. Sem solicitação na tela (vazio ou erro), a seção não aparece. Uma nova busca (RF-08) fecha a seção e descarta o texto. A solicitação original não muda. [U] | RN-08 | construído (versão 2, comprovado: T-11, T-18 e T-21 passo 4) |
| RF-10 | ao clicar em "Responder via e-mail", abrir em nova aba a tela de escrever do serviço de e-mail do usuário, na conta configurada para responder, já preenchida pela RN-08. O Órbita não envia: o usuário confere e envia por lá. Depois de abrir, a tela avisa e mantém o texto na caixa. Resposta vazia não abre nada (RN-07, E05); nova aba bloqueada pelo navegador gera aviso (E06). [U] | RN-07, RN-08 | construído (versão 2, comprovado: T-13, T-15, T-16 e T-19) |
| RF-11 | depois de abrir o serviço de e-mail (RF-10), mostrar o botão "Marcar como enviada". O clique mostra a mensagem de sucesso "Marcada como enviada só nesta tela. A marcação não foi gravada." (textos de 09/12/2026; antes "respondida") e não impede responder de novo ("Complementar resposta", RN-22). [IA>U] | RN-09 | construído (versão 2, comprovado: T-21, 09/12/2026; nome novo e RN-22: T-34, T-35 e T-35b na ficha v6) |
| RF-12 | incluir, no fim da resposta preparada, a pergunta "Sua demanda foi entregue?" com os links Sim e Não, que abrem a confirmação já pronta no serviço de e-mail do solicitante. Sem código da solicitação ou sem endereço da caixa, a pergunta não entra. [U] | RN-12 | construído (versão 3, comprovado: T-22 passos 4 a 6) |
| RF-13 | ler as confirmações de entrega da caixa, separadas das solicitações (até a quantidade máxima de conversas de confirmação por busca, configuração do ambiente), e ligar cada uma à sua solicitação. [U] | RN-03, RN-10, RN-11 | construído (versão 3, comprovado: T-22 passo 7) |
| RF-14 | mostrar, numa faixa acima do cartão da solicitação, a situação da entrega: validada, contestada ou aguardando confirmação, com ícone e uma linha pequena com a data e a hora da confirmação. [U] | RN-11 | construído (versão 3, comprovado: aguardando no T-22 passo 3; validada no T-22 passo 7; contestada no T-23) |

"Construído" não quer dizer provado: ver `07-verificacao-e-evidencias.md`. Valores dos limites no protótipo: `../prototipo/01-correspondencia.md`.
