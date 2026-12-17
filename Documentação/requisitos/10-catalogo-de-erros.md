# 10 · Catálogo de erros

> **Para que serve:** listar cada erro que o usuário pode ver, a causa e o que o sistema faz.
> **Quem lê:** design, desenvolvimento, operação e suporte.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção) · requisitos de tratamento de erro

Origem: backlog aprovado [IA>U] 05/12/2026. Primeiro só na documentação; no código, depois e com aprovação.

| ID | Quando acontece | O que o sistema faz | Mensagem planejada | Hoje no protótipo |
|---|---|---|---|---|
| E01 | O leitor não responde no tempo máximo de espera (RNF-04). | Para de esperar e avisa. | Principal: "A busca não obteve resposta." Linha pequena: "O leitor não respondeu em [tempo máximo de espera] segundos." [U] 08/12/2026 (substitui "Sem conexão agora. Tente de novo.") | no código desde 08/12/2026 (texto na ficha `../operacao/versoes/v5.md`, complemento); testado no simulado |
| E02 | O leitor não está configurado no ambiente. | Mostra o exemplo fictício (RF-07) com um aviso de "modo exemplo". | Principal: "A busca não está configurada." Linha pequena: "Link do leitor não informado. A tela exibe uma solicitação de exemplo." [U] 08/12/2026 | no código desde 08/12/2026 (texto na ficha `../operacao/versoes/v5.md`, complemento); testado no simulado |
| E03 | A lista de palavras-chave está vazia (RN-06). | O leitor recusa a leitura e devolve erro. | Principal: "Nenhuma solicitação identificada: o sistema ainda não tem critérios para reconhecer e-mails de solicitação." Linha pequena (informação técnica): "A busca ainda não tem palavras-chave. Peça ao responsável pelo sistema para cadastrar pelo menos uma." [IA>U] 06/12/2026 (substitui o texto de 05/12/2026) | texto novo no código (versão 2), comprovado em 08/12/2026 (T-20); o recusar com lista vazia segue comprovado (T-06) |
| E04 | A resposta do leitor não pode ser lida. | Avisa o erro. | Principal: "A busca retornou um dado inválido." Linha pequena: "A resposta do leitor não pôde ser lida." [U] 08/12/2026 (substitui "Erro ao ler os e-mails.") | no código desde 08/12/2026 (texto na ficha `../operacao/versoes/v5.md`, complemento); testado no simulado |
| E05 | O usuário clica em "Responder via e-mail" com a resposta vazia (RN-07). | Não abre o serviço de e-mail, avisa e põe o foco na caixa de texto. | "Escreva a resposta antes de enviar." [IA>U] 06/12/2026 | no código e comprovado em 06/12/2026 (T-12) |
| E06 | O navegador bloqueia a nova aba do serviço de e-mail (RF-10). | Avisa e mantém o texto na caixa. | "Não foi possível abrir o e-mail. Permita novas abas neste navegador e tente de novo." [IA] | no código (versão 2); no T-17 não disparou, porque o navegador do teste abre a aba por clique mesmo com bloqueio |

Estado: E01, E02 e E04 estão no código desde 08/12/2026; E03 está no código e o texto novo foi comprovado (T-20); E07 a E09 entraram na v4 (ficha `../operacao/versoes/v4.md`); E05 e E06 entraram no código na versão 2; E05 comprovado (T-12); E06 testado (T-17), sem disparar no navegador do teste. Textos da tela: `../design/07-conteudo-e-mensagens.md`.

Regra dos avisos [U] 06/12/2026: o aviso diz ao usuário, em linguagem de usuário, o que aconteceu. O detalhe técnico, quando houver, vai numa linha pequena embaixo.
