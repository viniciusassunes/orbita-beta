# 03 · Regras de negócio

> **Para que serve:** catálogo das regras que valem independentemente de tela ou código.
> **Quem lê:** produto, desenvolvimento e suporte.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção) · regras de negócio em catálogo próprio, separado dos requisitos

| ID | Regra | Origem |
|---|---|---|
| RN-01 | Um e-mail só é identificado se o assunto ou o corpo tiver alguma palavra-chave, sem diferenciar maiúsculas e acentos. | [U] |
| RN-02 | As palavras-chave formam uma lista editável, definida na configuração de cada ambiente. Os valores usados no protótipo estão em `../prototipo/01-correspondencia.md`. | [U] (ADR-04) |
| RN-03 | O sistema nunca altera a caixa: não apaga, não move, não marca como lido e não envia nada. | [U] |
| RN-04 | A tela Solicitação mostra só a solicitação mais recente. **Mais recente** = o e-mail identificado cuja mensagem original (a primeira mensagem da conversa) tem a maior data e hora de recebimento. Respostas na conversa não mudam essa ordem. A ordem é feita pelo leitor, nunca herdada da ordem em que a caixa devolve as conversas. Empate na mesma data e hora: vale a ordem devolvida pela busca. | [U] 05/12/2026 (definição exata: [U] 05/12/2026, versão 1) |
| RN-05 | E-mail sem palavra-chave não sai do leitor: nunca chega à tela. | [U] |
| RN-06 | A lista de palavras-chave nunca fica vazia. Se estiver vazia, o leitor recusa a leitura e devolve erro (E03). | [IA>U] (backlog aprovado) |
