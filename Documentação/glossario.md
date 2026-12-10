# Glossário

> **Para que serve:** definir os termos usados em toda a documentação (único glossário).
> **Quem lê:** todas as frentes.
> **Referência:** —

| Termo | Significado |
|---|---|
| A definir | Marca do que depende do ambiente real e ainda não foi decidido (ADR-14). |
| Acessibilidade | Capacidade de pessoas com deficiência usarem o sistema. Piso: ISO/IEC 40500 nível AA (ADR-12). |
| ADR | Registro curto de uma decisão: contexto, decisão e consequência. |
| Busca restrita | Pedido à caixa só das conversas com alguma palavra-chave, antes do limite de quantidade (RF-01, versão 1). |
| Buscar solicitação | Botão da tela Solicitação que lê a caixa de novo sem recarregar a página (RF-08). |
| Caixa de solicitações | Caixa de entrada de e-mail que recebe as solicitações. Na produção, é uma caixa dedicada (ADR-02). |
| Caixa de teste | Caixa de e-mail pessoal usada só para testes, nunca a de trabalho (ADR-03). |
| Caixa de texto da resposta | Campo de várias linhas, abaixo da solicitação, onde o usuário escreve a resposta (RF-09). |
| Canal de entrega | Caminho por onde a tela pede e recebe os e-mails do leitor (I-02). |
| Código da solicitação | Código único da mensagem original, dado pela caixa. Vai no assunto da confirmação e liga a confirmação à solicitação (RN-11). |
| Confirmação de entrega | E-mail do solicitante cujo assunto começa com "Confirmação de entrega:", com Sim ou Não. Nunca é solicitação (RN-10, RN-12). |
| Configuração do ambiente | Valores que mudam de um ambiente para outro (endereço do leitor, palavras-chave, limites, conta que responde), fora do código (ADR-10). |
| Conta que responde | Conta do serviço de e-mail em que a resposta abre (RF-10). Vazia = conta padrão do usuário no navegador. |
| Complementar resposta | Botão que aparece depois de "Marcar como enviada" e reabre a caixa de texto limpa para outra resposta à mesma solicitação (RN-09, RN-22). |
| Critério de pronto | Lista de 7 itens que uma peça precisa cumprir para contar como pronta (ADR-11). |
| Documentação de teste | A pasta `prototipo/`: como o protótipo foi feito e testado, com as ferramentas (ADR-14). |
| Documentação neutra | Documentação oficial do Órbita: as pastas `requisitos/`, `design/`, `arquitetura/`, `operacao/` e `usuario/`. Descreve o funcionamento, vale para qualquer lugar e não cita ferramenta. Tem a marca Órbita; neutra não quer dizer sem marca (ADR-14). |
| Entrega contestada | Situação em que o solicitante respondeu Não (RF-14). |
| Entrega validada | Situação em que o solicitante respondeu Sim (RF-14). |
| Encerrar e voltar ao início | Botão que aparece depois de "Marcar como enviada" e fecha a operação de resposta: a tela fica sem solicitação até nova busca. Não encerra a demanda; quem encerra é "Encerrar solicitação" (RN-22). |
| Encerrar solicitação | Botão que encerra a demanda, com justificativa obrigatória; o solicitante recebe o e-mail de encerramento (versão 4). |
| Entrada | Capa do sistema, com o atalho para a Solicitação. Não é tela do sistema (ADR-08). |
| Faixa de entrega | Faixa acima do cartão que mostra a situação da demanda: recebida, aguardando, validada, contestada (RF-14) ou encerrada (versão 4). |
| Equidade | Meta de design: resultado equivalente para pessoas com diferentes capacidades, contextos e recursos, e não só acesso (ADR-12). |
| Equipe de atendimento | Papel de quem recebe e atende as solicitações. É o usuário da tela. |
| Erro (E01…) | Situação de falha catalogada em `requisitos/10-catalogo-de-erros.md`. |
| Espinha dorsal | O caminho mínimo do sistema, de ponta a ponta: a solicitação chega, é lida, é respondida e a resposta chega ao solicitante. Comprovada na versão 2 (T-19). |
| ISO/IEC 40500 | Norma internacional idêntica à WCAG 2.0, com as regras de acessibilidade para conteúdo web. |
| Leitor | Componente que lê a caixa de solicitações, filtra por palavra-chave e entrega o resultado à tela. Até a versão 3, somente leitura; desde a versão 4, também envia o e-mail de encerramento (ficha `operacao/versoes/v4.md`). |
| Mais recente | Definição exata em RN-04 (`requisitos/03-regras-de-negocio.md`): maior data e hora da mensagem original. |
| Marcar como enviada | Botão que mostra, só na tela, que a resposta foi enviada (a 1ª ou um complemento). Não grava nada (RF-11, RN-09). Antes "Marcar como respondida" (até 09/12/2026). |
| Modo exemplo | Funcionamento da tela sem leitor configurado: ela mostra um e-mail fictício (RF-07). |
| MVP | Versão mínima, feita para provar que a lógica funciona. |
| Palavra-chave | Termo que precisa estar no assunto ou no corpo para o e-mail passar pelo leitor. |
| Pergunta de entrega | "Sua demanda foi entregue?", com os links Sim e Não, no fim da resposta (RF-12). |
| Pendente | Marca do que ainda falta fazer ou provar. |
| Responder solicitação | Botão, abaixo do cartão da solicitação, que abre a caixa de texto da resposta (RF-09). |
| Responder via e-mail | Botão que abre o serviço de e-mail do usuário em nova aba, com a resposta já preenchida. Não envia: quem envia é o usuário (RF-10). Antes se chamava "Enviar resposta". |
| Resposta aberta | Estado da resposta entre "Responder via e-mail" e "Marcar como enviada" ou "Cancelar". Só uma por vez: enquanto aberta, "Responder via e-mail" some (RN-22). |
| Resposta rústica | Forma de responder da versão 2: o Órbita prepara a resposta e o usuário a envia pelo próprio serviço de e-mail (ADR-17). |
| Resposta vazia | Definição exata em RN-07: sem nenhum caractere depois de tirar espaços e linhas em branco do começo e do fim. |
| Retorno visual | Mensagem na tela que confirma uma ação do usuário, sem gravar nada. Toda ação do usuário tem retorno visível [U] 06/12/2026. |
| RN / RF / RNF | Regra de negócio / requisito funcional / requisito não funcional. |
| Sem insumo | Marca de um campo ou seção que já existe mas ainda não tem dado para ser preenchido (ADR-13). |
| Serviço de e-mail do usuário | Programa ou site de e-mail em que o usuário escreve e envia os próprios e-mails (I-04). |
| Solicitação | Pedido enviado por e-mail à equipe que atende as solicitações. Também é o nome da única tela do sistema, que o mostra. |
| Teste de leitura | Teste do RF-08: apagar o e-mail na caixa e buscar de novo; ele precisa sumir da tela. |
| Tratativa | Etapa em que uma pessoa avalia a solicitação e a responde. Na versão 2, de forma rústica; na versão 3, o solicitante confirma a entrega por e-mail (ADR-18); depois, com envio direto (ADR-17). |
| UC | Caso de uso. |

## Termos do protótipo
Só aparecem em `prototipo/`.

| Termo | Significado |
|---|---|
| App da web | Forma de publicar o leitor do protótipo (Google Apps Script) com um link que termina em `/exec`. |
| BEM | Padrão de nomes de classe CSS: `bloco__elemento--variacao`. Usado no protótipo (`prototipo/02-implementacao-tecnica.md`, "Convenção de código"). |
| JSONP | Resposta em forma de chamada de função, que deixa a página aberta por duplo clique ler o leitor. |
