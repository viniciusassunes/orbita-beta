# 10 · Catálogo de erros

> **Para que serve:** listar cada erro que o usuário pode ver, a causa e o que o sistema faz.
> **Quem lê:** design, desenvolvimento, operação e suporte.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção) · requisitos de tratamento de erro

Origem: backlog aprovado [IA>U] 05/12/2026. Primeiro só na documentação; no código, depois e com aprovação.

| ID | Quando acontece | O que o sistema faz | Mensagem planejada | Hoje no protótipo |
|---|---|---|---|---|
| E01 | O leitor não responde no tempo máximo de espera (RNF-04). | Para de esperar e avisa. | "Sem conexão agora. Tente de novo." | "Não foi possível ler os e-mails agora." + motivo |
| E02 | O leitor não está configurado no ambiente. | Mostra o exemplo fictício (RF-07) com um aviso de "modo exemplo". | sem insumo: texto do aviso ainda não definido. | mostra o exemplo, sem aviso |
| E03 | A lista de palavras-chave está vazia (RN-06). | O leitor recusa a leitura e devolve erro. | "Nenhuma palavra-chave cadastrada. Cadastre ao menos uma palavra-chave para buscar as solicitações." [U] 05/12/2026 | no código e comprovado em 05/12/2026 (T-06) |
| E04 | A resposta do leitor não pode ser lida. | Avisa o erro. | "Erro ao ler os e-mails." | "Não foi possível ler os e-mails agora." + motivo |

Estado: E01, E02 e E04 estão **pendentes** no código; E03 está no código (ver PAINEL, backlog). Textos da tela: `../design/07-conteudo-e-mensagens.md`.
