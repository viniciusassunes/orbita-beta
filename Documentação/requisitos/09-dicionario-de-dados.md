# 09 · Dicionário de dados

> **Para que serve:** definir os campos do e-mail que o sistema lê e mostra. Fonte única desses campos.
> **Quem lê:** design, desenvolvimento e suporte.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção) · requisitos lógicos de dados

Decisão [U] 05/12/2026: os campos ficam como estão hoje. Houve a proposta de reduzir para remetente, data e hora e texto, e o dono do projeto a recusou.

![Figura 1 — Modelo de dados](img/modelo-de-dados.svg)

**Figura 1 — Modelo de dados.** A resposta do leitor contém de 0 a N e-mails; a tela mostra só o mais recente (RN-04).
Fonte: elaboração própria, 05/12/2026.

## E-mail identificado
| Campo | Identificador | Tipo | Conteúdo | Aparece na tela |
|---|---|---|---|---|
| Assunto | `assunto` | texto | Assunto do e-mail; vazio vira "(sem assunto)". | título do cartão |
| Remetente · nome | `de_nome` | texto | Nome de exibição de quem enviou. | nome e iniciais do avatar |
| Remetente · endereço | `de_email` | texto | Endereço de quem enviou. | linha de dados |
| Destinatário | `para` | texto | Endereço(s) de destino, como a caixa informa. | "Para: …" |
| Data e hora | `data` | data e hora (ISO 8601) | Data e hora de recebimento da mensagem original (primeira da conversa), mostrada em pt-BR (data média e hora curta). É o campo que define a ordem (RN-04). | linha de dados |
| Corpo | `corpo` | texto puro | Conteúdo do e-mail, até o tamanho máximo configurado (RF-01). Sempre texto, nunca código de página (RNF-02). | corpo do cartão |

## Resposta do leitor
| Campo | Tipo | Conteúdo |
|---|---|---|
| `gerado_em` | data e hora (ISO 8601) | Momento da leitura. |
| `itens` | lista de e-mails identificados | Ordenada por `data`, da maior para a menor: o mais recente primeiro (RN-04). Não vem quando há `erro`. |
| `erro` | texto (código do catálogo) | Só quando o leitor recusa a leitura. Hoje: `E03`, lista de palavras-chave vazia (RN-06). |
| `mensagem` | texto | Vem junto com `erro`: o texto que a tela mostra, sem prefixo (`10-catalogo-de-erros.md`). |
