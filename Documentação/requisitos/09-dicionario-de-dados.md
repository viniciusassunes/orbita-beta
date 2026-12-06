# 09 · Dicionário de dados

> **Para que serve:** definir os campos do e-mail que o sistema lê e mostra. Fonte única desses campos.
> **Quem lê:** design, desenvolvimento e suporte.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção) · requisitos lógicos de dados

Decisão [U] 05/12/2026: os campos ficam como estão hoje. Houve a proposta de reduzir para remetente, data e hora e texto, e o dono do projeto a recusou.

![Figura 1 — Modelo de dados](img/modelo-de-dados.svg)

**Figura 1 — Modelo de dados.** A resposta do leitor contém de 0 a N e-mails; a tela mostra só o mais recente (RN-04) e monta a partir dele a resposta preparada, que não é gravada.
Fonte: elaboração própria, 06/12/2026 (versão 2).

## E-mail identificado
| Campo | Identificador | Tipo | Conteúdo | Aparece na tela |
|---|---|---|---|---|
| Código | `id` | texto | Código único da mensagem original, dado pela caixa. Liga a confirmação à solicitação (RN-11). Versão 3. | não (vai no assunto da confirmação) |
| Assunto | `assunto` | texto | Assunto do e-mail; vazio vira "(sem assunto)". | título do cartão |
| Remetente · nome | `de_nome` | texto | Nome de exibição de quem enviou. | nome e iniciais do avatar |
| Remetente · endereço | `de_email` | texto | Endereço de quem enviou. | linha de dados |
| Destinatário | `para` | texto | Endereço(s) de destino, como a caixa informa. | "Para: …" |
| Data e hora | `data` | data e hora (ISO 8601) | Data e hora de recebimento da mensagem original (primeira da conversa), mostrada em pt-BR (data média e hora curta). É o campo que define a ordem (RN-04). | linha de dados |
| Corpo | `corpo` | texto puro | Conteúdo do e-mail, até o tamanho máximo configurado (RF-01). Sempre texto, nunca código de página (RNF-02). | corpo do cartão |
| Entrega | `entrega` | `sim`, `nao` ou vazio | Resposta da confirmação válida mais recente (RN-11). Vazio = sem confirmação. Versão 3. | faixa de entrega |
| Data da entrega | `entrega_em` | data e hora (ISO 8601) ou vazio | Data e hora de recebimento dessa confirmação. Versão 3. | linha pequena da faixa |

## Resposta do leitor
| Campo | Tipo | Conteúdo |
|---|---|---|
| `gerado_em` | data e hora (ISO 8601) | Momento da leitura. |
| `itens` | lista de e-mails identificados | Ordenada por `data`, da maior para a menor: o mais recente primeiro (RN-04). Não vem quando há `erro`. |
| `erro` | texto (código do catálogo) | Só quando o leitor recusa a leitura. Hoje: `E03`, lista de palavras-chave vazia (RN-06). |
| `mensagem` | texto | Vem junto com `erro`: texto de reserva. A tela mostra o aviso do catálogo para o código (`10-catalogo-de-erros.md`); só usa `mensagem` se não conhecer o código. |

## Resposta preparada (versão 2)
Montada na tela a partir da solicitação mostrada. **Não é gravada**: existe só enquanto a caixa de texto está aberta e na tela de escrever do serviço de e-mail.

| Campo | Origem | Regra |
|---|---|---|
| Para | `de_email` da solicitação | RN-08 |
| Assunto | `assunto` da solicitação | "Re: " + assunto, sem repetir o "Re:"; sem assunto, "Re:" (RN-08) |
| Corpo | texto digitado pelo usuário | sem espaços e linhas em branco no começo e no fim; vazio não sai (RN-07) |
| Conta que responde | configuração do ambiente | escolhe a conta do serviço de e-mail; vazia = a conta padrão do usuário (I-04) |
| Pergunta de entrega (versão 3) | `id` e `assunto` da solicitação; endereço da caixa | "---", "Sua demanda foi entregue?", links Sim e Não no fim do corpo (RN-12) |

## Confirmação de entrega (versão 3)
E-mail que o solicitante envia à caixa pelo link Sim ou Não. **Não é gravado**: o leitor o lê da caixa a cada busca.

| Campo | Regra |
|---|---|
| Para | endereço da caixa de solicitações (configuração do ambiente; vazio = primeiro endereço do campo `para` da solicitação) |
| Assunto | "Confirmação de entrega: Sim · Ref. [código] · [assunto original]" (ou Não) (RN-12) |
| Corpo | frase de Sim ou de Não + "Envie este e-mail sem mudar o assunto" (RN-12) |
| Remetente | precisa ser o remetente da solicitação (RN-11) |
