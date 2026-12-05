# 05 · Visão de componentes

> **Para que serve:** descrever cada peça do sistema e o que ela faz.
> **Quem lê:** desenvolvimento e operação.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · ponto de vista Componentes

**Figura 3 — Diagrama de componentes.** Sem insumo ainda: a versão neutra desta figura ainda não foi gerada (ADR-14). A versão do protótipo está em `../prototipo/02-implementacao-tecnica.md`.

## Leitor
- **Leitura da caixa:** lê a caixa de solicitações, até a quantidade máxima por busca, pegando a primeira mensagem de cada conversa e o corpo até o tamanho máximo (RF-01).
- **Filtro por palavra-chave:** compara assunto e corpo com a lista de palavras-chave, sem diferenciar maiúsculas e acentos; descarta o resto (RF-02).
- **Entrega:** devolve pelo canal de entrega a resposta descrita em `../requisitos/09-dicionario-de-dados.md` (RF-03).
- Nunca altera a caixa (RN-03).

## Capa Entrada
Logo e frase lado a lado, e um atalho para a Solicitação. Não tem lógica.

## Tela Solicitação
- **Carregar:** pede os e-mails ao leitor, com o tempo máximo de espera. Sem leitor configurado, usa um exemplo fictício (RF-07).
- **Mostrar solicitação:** monta o cartão do e-mail mais recente. O texto do e-mail entra sempre como texto (RNF-02).
- **Mostrar vazio ou erro:** mensagem quando não há e-mail ou quando o leitor falha (RF-06).
- **Buscar de novo:** responde ao botão "Buscar solicitação": desativa o botão, carrega e redesenha a área do e-mail, sem recarregar a página (RF-08).

## Configuração do ambiente
Guarda o que muda entre ambientes: endereço do leitor, palavras-chave e limites. Fica fora do repositório (ADR-10).

## Estilo
Tokens e componentes visuais: `../design/05-design-system.md`.

Funções e arquivos do protótipo: `../prototipo/02-implementacao-tecnica.md`.
