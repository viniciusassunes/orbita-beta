# 05 · Visão de componentes

> **Para que serve:** descrever cada peça do sistema e o que ela faz.
> **Quem lê:** desenvolvimento e operação.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · ponto de vista Componentes

![Figura 4 — Diagrama de componentes](img/visao-componentes.svg)

**Figura 4 — Diagrama de componentes.**
Fonte: elaboração própria, 06/12/2026 (versão 3).

## Leitor
- **Leitura da caixa:** pede à caixa de solicitações só as conversas com alguma palavra-chave, até a quantidade máxima por busca, pegando a primeira mensagem de cada conversa e o corpo até o tamanho máximo (RF-01; limitações em R-08 e R-09).
- **Filtro por palavra-chave:** compara assunto e corpo com a lista de palavras-chave, sem diferenciar maiúsculas e acentos; descarta o resto (RF-02).
- **Ordenação:** ordena os e-mails identificados do mais recente para o mais antigo (definição exata em RN-04).
- **Confirmações (versão 3):** busca à parte as confirmações de entrega, até a quantidade máxima de conversas de confirmação; separa-as das solicitações (RN-10) e liga cada solicitação à confirmação válida mais recente (RN-11, RF-13).
- **Entrega:** devolve pelo canal de entrega a resposta descrita em `../requisitos/09-dicionario-de-dados.md` (RF-03).
- Nunca altera a caixa (RN-03). A confirmação é só lida, como as solicitações.

## Capa Entrada
Logo e frase lado a lado, e um atalho para a Solicitação. Não tem lógica.

## Tela Solicitação
- **Carregar:** pede os e-mails ao leitor, com o tempo máximo de espera. Sem leitor configurado, usa um exemplo fictício (RF-07).
- **Mostrar solicitação:** monta o cartão do e-mail mais recente. O texto do e-mail entra sempre como texto (RNF-02).
- **Mostrar vazio ou erro:** mensagem quando não há e-mail ou quando o leitor falha (RF-06).
- **Buscar de novo:** responde ao botão "Buscar solicitação": desativa o botão, carrega e redesenha a área do e-mail, sem recarregar a página (RF-08). Também fecha a resposta e descarta o texto.
- **Responder (versão 2):** abaixo do cartão, mostra o botão "Responder solicitação" e a caixa de texto (RF-09); confere a RN-07, monta a resposta pela RN-08 e abre o serviço de e-mail do usuário em nova aba (RF-10, I-04). Depois de abrir, oferece "Marcar como respondida", que só mostra a mensagem de sucesso (RF-11, RN-09). Não envia nada nem grava nada.
- **Pergunta de entrega (versão 3):** acrescenta ao fim da resposta a pergunta e os links Sim e Não (RF-12, RN-12).
- **Faixa de entrega (versão 3):** acima do cartão, mostra a situação da entrega com ícone, frase e data (RF-14).

## Configuração do ambiente
Guarda o que muda entre ambientes: endereço do leitor, palavras-chave, limites e a conta que responde (versão 2). Na versão 3, a conta que responde também é o endereço para onde vai a confirmação. Fica fora do repositório (ADR-10).

## Estilo
Tokens e componentes visuais: `../design/05-design-system.md`.

Funções e arquivos do protótipo: `../prototipo/02-implementacao-tecnica.md`.
