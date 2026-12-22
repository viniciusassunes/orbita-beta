# Glossário

> **Para que serve:** definir os termos usados em toda a documentação (único glossário).
> **Quem lê:** todas as frentes.
> **Referência:** —

| Termo | Significado |
|---|---|
| A definir | Marca do que depende do ambiente real e ainda não foi decidido (ADR-14). |
| Abrir nova solicitação | Link do e-mail de encerramento que abre um e-mail novo com o assunto "Solicitação <departamento>", reconhecido como solicitação mesmo sem palavra-chave (RN-18). |
| Acessibilidade | Capacidade de pessoas com deficiência usarem o sistema. Piso: ISO/IEC 40500 nível AA (ADR-12). |
| ADR | Registro curto de uma decisão: contexto, decisão e consequência. |
| Atualizar solicitações | Botão da tela Solicitação que lê a caixa de novo sem recarregar a página (RF-08, RF-30). Antes "Buscar solicitações" (versão 8) e "Buscar solicitação". |
| Busca restrita | Pedido à caixa só das conversas com alguma palavra-chave, antes do limite de quantidade (RF-01, versão 1). |
| Caixa de solicitações | Caixa de entrada de e-mail que recebe as solicitações. Na produção, é uma caixa dedicada (ADR-02). |
| Caixa de teste | Caixa de e-mail pessoal usada só para testes, nunca a de trabalho (ADR-03). |
| Caixa de texto da resposta | Campo de várias linhas, abaixo da solicitação, onde o usuário escreve a resposta (RF-09). |
| Canal de entrega | Caminho por onde a tela pede e recebe os e-mails do leitor (I-02). |
| Cancelar | Botão que fecha a caixa de texto da resposta ou da justificativa e apaga o texto, sem abrir nem enviar nada (RF-09, RF-16). |
| Cartão da solicitação | Bloco da janela de detalhes que mostra a solicitação: etiqueta CAU, assunto, remetente, destinatário e corpo (RF-04, RF-20, RF-21). O número de registro e as datas ficam no topo da janela (RF-24). |
| CAU | Número do chamado aberto no sistema de atendimento da tecnologia e ligado à solicitação; uma solicitação pode ter vários, em ordem de chegada (RN-19 a RN-21, fichas v5 e v6). |
| CAU complementar | CAU que chega para um pedido que já tem número e se soma a ele, em ordem de chegada (RN-21). |
| Código da demanda | Linha "Código da demanda: <código>" no fim da resposta da equipe de atendimento; liga a resposta escrita do solicitante à solicitação (RN-13). O código é o mesmo do "Código da solicitação". |
| Código da solicitação | Código único da mensagem original, dado pela caixa. Vai no assunto da confirmação e liga a confirmação à solicitação (RN-11). |
| Complementar resposta | Botão que aparece depois de "Marcar como enviada" e reabre a caixa de texto limpa para outra resposta à mesma solicitação (RN-09, RN-22). |
| Configuração do ambiente | Valores que mudam de um ambiente para outro (endereço do leitor, palavras-chave, limites, conta que responde), fora do código (ADR-10). |
| Confirmação de entrega | E-mail do solicitante cujo assunto começa com "Confirmação de entrega:", com Sim ou Não. Nunca é solicitação (RN-10, RN-12). |
| Conta que responde | Conta do serviço de e-mail em que a resposta abre (RF-10). Vazia = conta padrão do usuário no navegador. |
| Contagem da lista | Linha "Exibindo N de T solicitações." embaixo da lista, logo acima de "Mostrar mais" (RF-23). |
| Conversa | Conjunto de mensagens encadeadas a partir de um e-mail, como a caixa as agrupa; é a chave do registro (RN-04, RN-23). |
| Correspondência de CAU | Regra que liga a CAU ao pedido: o texto do pedido, normalizado e sem assinatura, está contido no texto da CAU, e o pedido é anterior a ela (RN-20). |
| Critério de pronto | Lista de 7 itens que uma peça precisa cumprir para contar como pronta (ADR-11). |
| Cronômetro da próxima atualização | Previsão aproximada do tempo até a próxima leitura automática, no bloco "Atualização automática das solicitações", com um anel que se esvazia (RF-29). |
| Datas de abertura e de encerramento | "Aberta" = data e hora do recebimento; "Encerrada" = data e hora do encerramento, só na demanda encerrada (RF-23). |
| Demanda | A solicitação vista como trabalho da equipe de atendimento, do recebimento ao encerramento. |
| Departamento | Nome da área que recebe as solicitações, usado no assunto "Solicitação <departamento>"; configuração do ambiente (RN-18). |
| Dispensar aviso | X da faixa de situação que a esconde só na tela, até reabrir a janela de detalhes; não grava nada (RF-24). |
| Documentação de teste | A pasta `prototipo/`: como o protótipo foi feito e testado, com as ferramentas (ADR-14). |
| Documentação neutra | Documentação oficial do Órbita: as pastas `requisitos/`, `design/`, `arquitetura/`, `operacao/` e `usuario/`. Descreve o funcionamento, vale para qualquer lugar e não cita ferramenta. Tem a marca Órbita; neutra não quer dizer sem marca (ADR-14). |
| E-mail de CAU | E-mail com a palavra CAU seguida do número no assunto; não abre demanda nova, complementa a solicitação correspondente (RN-19). |
| E-mail de encerramento | E-mail que o sistema envia ao solicitante, com cópia para a caixa, ao encerrar a demanda; a 1ª linha "Demanda encerrada." é o registro do encerramento (RN-15, RF-17). |
| Encerramento | Fim definitivo da demanda: pelo primeiro Sim do solicitante ou pela equipe de atendimento, com justificativa; sai o e-mail de encerramento e a demanda não reabre (ficha v4). |
| Encerramento pendente | Alerta dentro da faixa "Entrega confirmada": o Sim chegou e o e-mail de encerramento ainda não saiu (ficha v6). |
| Encerrar e voltar ao início | Botão que aparece depois de "Marcar como enviada" e fecha a operação de resposta; desde a versão 8, fecha a janela de detalhes e volta à lista. Não encerra a demanda; quem encerra é "Encerrar solicitação" (RN-22, RF-24). |
| Encerrar solicitação | Botão que encerra a demanda, com justificativa obrigatória; o solicitante recebe o e-mail de encerramento (versão 4). |
| Entrada | Capa do sistema, com o atalho para a Solicitação. Não é tela do sistema (ADR-08). |
| Entrega confirmada | Situação em que o solicitante respondeu Sim (RF-14). Antes "Entrega validada" (até 22/12/2026). |
| Entrega contestada | Situação em que o solicitante respondeu Não (RF-14). |
| Equidade | Meta de design: resultado equivalente para pessoas com diferentes capacidades, contextos e recursos, e não só acesso (ADR-12). |
| Equipe de atendimento | Papel de quem recebe e atende as solicitações. É o usuário da tela. |
| Erro (E01…) | Situação de falha catalogada em `requisitos/10-catalogo-de-erros.md`. |
| Espinha dorsal | O caminho mínimo do sistema, de ponta a ponta: a solicitação chega, é lida, é respondida e a resposta chega ao solicitante. Comprovada na versão 2 (T-19). |
| Estado da solicitação | Situação gravada no registro: aberta ou encerrada (RN-23). |
| Etiqueta | Marca curta em destaque: a etiqueta CAU no cartão (RF-20, RF-21) e a etiqueta de estado no item da lista (RF-23). |
| Faixa de entrega | Faixa acima do cartão que mostra a situação da demanda: recebida, aguardando, confirmada, contestada (RF-14) ou encerrada (versão 4). |
| Fechar | Botão com X no topo da janela de detalhes que a fecha e volta à lista; não encerra a demanda (RF-24). |
| ISO/IEC 40500 | Norma internacional idêntica à WCAG 2.0, com as regras de acessibilidade para conteúdo web. |
| Item da lista | Linha da lista que resume uma solicitação: número de registro │ datas, estado, assunto e CAU; o olho abre a janela de detalhes (RF-23, RF-24). |
| Janela de detalhes | Janela aberta sobre a lista, na mesma tela, com o número de registro, as datas, a faixa de situação, o cartão e os botões de uma solicitação (RF-24). |
| Justificativa | Texto obrigatório, até 500 caracteres, com o motivo do encerramento pela equipe de atendimento; vai no e-mail de encerramento (RN-16). |
| Leitor | Componente que lê a caixa de solicitações, filtra por palavra-chave e entrega o resultado à tela. Até a versão 3, somente leitura; desde a versão 4, também envia o e-mail de encerramento (ficha `operacao/versoes/v4.md`). |
| Leitura automática | Leitura da caixa feita pelo leitor sozinho, em intervalo fixo, sem ninguém clicar em "Atualizar solicitações" (RN-26). |
| Limite configurável | Valor numérico definido na configuração de cada ambiente (ex.: quantidade de conversas por busca, tamanho do corpo, tempo de espera, tamanho da página); valores do protótipo em `prototipo/01-correspondencia.md` (ADR-14). |
| Limpar | Botão que apaga o texto da resposta ou da justificativa e mantém o formulário aberto (RF-26). |
| Lista de solicitações | Todas as solicitações devolvidas pela leitura, abertas e encerradas, da mais recente para a mais antiga, exibidas por tamanho de página (RN-25). |
| Mais recente | Definição exata em RN-04 (`requisitos/03-regras-de-negocio.md`): maior data e hora da mensagem original. |
| Marcar como enviada | Botão que mostra, só na tela, que a resposta foi enviada (a 1ª ou um complemento). Não grava nada (RF-11, RN-09). Antes "Marcar como respondida" (até 09/12/2026). |
| Mensagem original | Primeira mensagem de uma conversa; a data e hora dela ordena a lista (RN-04). |
| Modo exemplo | Funcionamento da tela sem leitor configurado: ela mostra solicitações fictícias (RF-07; 12 na versão 8). |
| Mostrar mais | Botão embaixo da lista ("Mostrar mais N solicitações") que acrescenta os próximos itens, até o tamanho da página; some quando todos estão exibidos (RF-25). |
| MVP | Versão mínima, feita para provar que a lógica funciona. |
| Número de registro | Identificador da solicitação no Órbita: COM + AAMM + sequência do mês, sem zero à esquerda (ex.: COM261211); nunca muda (RN-24). |
| Palavra-chave | Termo que precisa estar no assunto ou no corpo para o e-mail passar pelo leitor. |
| Pendente | Marca do que ainda falta fazer ou provar. |
| Pergunta de entrega | "Sua demanda foi entregue?", com os links Sim e Não, no fim da resposta (RF-12). |
| Primeiro Sim | Primeira confirmação Sim de uma demanda, por link ou escrita; encerra a demanda, e as confirmações seguintes são ignoradas (RN-14). |
| Rascunho | Texto da resposta ou da justificativa ainda não concluído, guardado por solicitação só na memória da página; volta ao reabrir a janela de detalhes (RF-26). |
| Recebimento | Data e hora da mensagem original, mostrada como "Aberta dd/mm hh:mm" (RF-22, RF-23). |
| Registro | Dados mínimos gravados de cada solicitação lida (número, CAU, assunto, remetente, data e hora, estado); chave = a conversa da solicitação (RN-23). |
| Remetente | Nome e endereço de quem enviou a solicitação; é para ele que a resposta vai (RN-08). |
| Responder solicitação | Botão, abaixo do cartão da solicitação, que abre a caixa de texto da resposta (RF-09). |
| Responder via e-mail | Botão que abre o serviço de e-mail do usuário em nova aba, com a resposta já preenchida. Não envia: quem envia é o usuário (RF-10). Antes se chamava "Enviar resposta". |
| Resposta aberta | Estado da resposta entre "Responder via e-mail" e "Marcar como enviada" ou "Cancelar". Só uma por vez: enquanto aberta, "Responder via e-mail" some (RN-22). |
| Resposta escrita | Sim ou Não escrito pelo solicitante na 1ª linha da resposta ao e-mail da equipe de atendimento; vale como confirmação de entrega (RN-13). |
| Resposta preparada | Para, assunto e corpo montados pela tela a partir da solicitação e do texto digitado; não é gravada (RN-08, dicionário de dados). |
| Resposta rústica | Forma de responder da versão 2: o Órbita prepara a resposta e o usuário a envia pelo próprio serviço de e-mail (ADR-17). |
| Resposta vazia | Definição exata em RN-07: sem nenhum caractere depois de tirar espaços e linhas em branco do começo e do fim. |
| Retorno visual | Mensagem na tela que confirma uma ação do usuário, sem gravar nada. Toda ação do usuário tem retorno visível [U] 06/12/2026. |
| RN / RF / RNF | Regra de negócio / requisito funcional / requisito não funcional. |
| Sem insumo | Marca de um campo ou seção que já existe mas ainda não tem dado para ser preenchido (ADR-13). |
| Serviço de e-mail do usuário | Programa ou site de e-mail em que o usuário escreve e envia os próprios e-mails (I-04). |
| Situação da demanda | O que a etiqueta do item e a faixa de entrega mostram: aguardando equipe (solicitação recebida), aguardando solicitante, entrega confirmada, entrega contestada ou demanda encerrada (RF-14, RF-18, RF-23). |
| Solicitação | Pedido enviado por e-mail à equipe de atendimento. Também é o nome da única tela do sistema, que mostra a lista das solicitações (versão 8). |
| Solicitante | Papel de quem envia a solicitação por e-mail e confirma ou contesta a entrega (RN-10 a RN-12). |
| Tamanho da página | Quantidade de itens exibidos de cada vez na lista; limite configurável (no protótipo, 10) (RN-25). |
| Tela que se atualiza sozinha | Tela Solicitação aberta que consulta o leitor de minuto em minuto e troca só o que mudou, sem clique (RF-28). |
| Tempo máximo de espera | Tempo que a tela espera a resposta do leitor antes de avisar E01; limite configurável (no protótipo, 20 s). |
| Teste de leitura | Teste do RF-08: apagar o e-mail na caixa e buscar de novo; ele precisa sumir da tela. |
| Tratativa | Etapa em que uma pessoa avalia a solicitação e a responde. Na versão 2, de forma rústica; na versão 3, o solicitante confirma a entrega por e-mail (ADR-18); depois, com envio direto (ADR-17). |
| UC | Caso de uso. |
| Última atualização automática | Hora da última leitura automática que a lista já reflete, no bloco "Atualização automática das solicitações" (RF-27). |
| Ver detalhes | Botão de olho do item da lista que abre a janela de detalhes (RF-24). |
| Verificação da caixa | Leitura da caixa que encerra as demandas com Sim e grava os registros; hoje roda à mão, e a verificação automática fica para a v9 (RF-17, ficha v7). |

Regra [U] 17/12/2026: o glossário cresce por versão. Cada ficha de versão traz a linha "Termos novos" e o glossário recebe só essas linhas (base completa da v0 à v8 conferida em 17/12/2026, e a v8 de novo em 22/12/2026, com as fichas, os requisitos, o dicionário de dados e os textos da tela).

## Termos do protótipo
Só aparecem em `prototipo/`.

| Termo | Significado |
|---|---|
| App da web | Forma de publicar o leitor do protótipo (Google Apps Script) com um link que termina em `/exec`. |
| BEM | Padrão de nomes de classe CSS: `bloco__elemento--variacao`. Usado no protótipo (`prototipo/02-implementacao-tecnica.md`, "Convenção de código"). |
| JSONP | Resposta em forma de chamada de função, que deixa a página aberta por duplo clique ler o leitor. |
