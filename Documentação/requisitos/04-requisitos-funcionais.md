# 04 · Requisitos funcionais

> **Para que serve:** listar o que o sistema faz, um requisito por linha.
> **Quem lê:** devs e designers.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção)

| ID | O sistema deve… | Regra | Estado |
|---|---|---|---|
| RF-01 | ler até 20 conversas da caixa de entrada, pegando a primeira mensagem de cada uma e até 6000 caracteres do corpo. | RN-03 | construído |
| RF-02 | identificar os e-mails pela palavra-chave e descartar os demais. | RN-01, RN-02, RN-05 | construído |
| RF-03 | entregar os e-mails identificados por um link (JSON ou JSONP). | RN-05 | construído |
| RF-04 | mostrar o e-mail identificado mais recente, com os campos do dicionário de dados (`09-dicionario-de-dados.md`). | RN-04 | construído |
| RF-05 | levar o usuário da capa (Entrada) para a tela Solicitação e de volta. | — | construído |
| RF-06 | avisar quando não há e-mail ou quando o leitor falha ou não responde em 20 s. | — | construído |
| RF-07 | mostrar um e-mail fictício de exemplo quando o endereço do leitor não está configurado. | — | construído |
| RF-08 | ter um botão "Buscar solicitação" na tela Solicitação que busca de novo no leitor sem recarregar a página. Enquanto busca, mostra "Buscando…" e fica desativado; o novo conteúdo é anunciado ao leitor de tela. [U] | RN-04 | construído |

"Construído" não quer dizer provado: ver `07-verificacao-e-evidencias.md`.
