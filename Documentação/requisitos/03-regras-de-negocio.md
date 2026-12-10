# 03 · Regras de negócio

> **Para que serve:** catálogo das regras que valem independentemente de tela ou código.
> **Quem lê:** produto, desenvolvimento e suporte.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção) · regras de negócio em catálogo próprio, separado dos requisitos

| ID | Regra | Origem |
|---|---|---|
| RN-01 | Um e-mail só é identificado se o assunto ou o corpo tiver alguma palavra-chave, sem diferenciar maiúsculas e acentos. | [U] |
| RN-02 | As palavras-chave formam uma lista editável, definida na configuração de cada ambiente. Os valores usados no protótipo estão em `../prototipo/01-correspondencia.md`. | [U] (ADR-04) |
| RN-03 | O sistema nunca altera a caixa: não apaga, não move, não marca como lido e não envia nada. A resposta da versão 2 não quebra esta regra: quem envia é o usuário, pelo próprio serviço de e-mail (RN-08). | [U] (complemento: versão 2, 05/12/2026) |
| RN-04 | A tela Solicitação mostra só a solicitação mais recente. **Mais recente** = o e-mail identificado cuja mensagem original (a primeira mensagem da conversa) tem a maior data e hora de recebimento. Respostas na conversa não mudam essa ordem. A ordem é feita pelo leitor, nunca herdada da ordem em que a caixa devolve as conversas. Empate na mesma data e hora: vale a ordem devolvida pela busca. | [U] 05/12/2026 (definição exata: [U] 05/12/2026, versão 1) |
| RN-05 | E-mail sem palavra-chave não sai do leitor: nunca chega à tela. | [U] |
| RN-06 | A lista de palavras-chave nunca fica vazia. Se estiver vazia, o leitor recusa a leitura e devolve erro (E03). | [IA>U] (backlog aprovado) |
| RN-07 | Resposta vazia não sai. **Resposta vazia** = texto que, sem os espaços e as linhas em branco do começo e do fim, não tem nenhum caractere. Nesse caso, o serviço de e-mail não é aberto e a tela avisa (E05). | [U] 05/12/2026 (definição exata: versão 2) |
| RN-08 | A resposta é sempre preparada assim: **para** = endereço do remetente da solicitação (`de_email`); **assunto** = "Re: " seguido do assunto original, sem repetir o "Re:" se o assunto já começar com ele (sem diferenciar maiúsculas); sem assunto, fica "Re:"; **corpo** = o texto digitado, sem os espaços e as linhas em branco do começo e do fim. A solicitação original nunca muda. O envio é sempre do usuário, depois de conferir, no serviço de e-mail. | [U] 05/12/2026 (definição exata: versão 2) |
| RN-09 | "Marcar como enviada" (antes "Marcar como respondida"; 09/12/2026) é só um retorno visual na tela: não grava nada, não muda a caixa e não impede responder de novo ("Complementar resposta", RN-22 na ficha `../operacao/versoes/v6.md`). Some com "Complementar resposta", com "Encerrar e voltar ao início", com uma nova busca ou ao recarregar a página. Registrar respostas é uma etapa futura. | [IA>U] 06/12/2026 |
| RN-10 | **Confirmação de entrega** = e-mail cujo assunto começa com "Confirmação de entrega:" (sem diferenciar maiúsculas e acentos). Uma confirmação nunca é solicitação: não aparece na tela como solicitação, mesmo que tenha palavra-chave. | [IA>U] 06/12/2026 (versão 3) |
| RN-11 | A confirmação vale para uma solicitação quando: (a) o assunto segue o formato da RN-12 e (b) o código no assunto é o código da solicitação e (c) o remetente da confirmação é o remetente da solicitação. Havendo várias, vale a de maior data e hora. Assunto fora do formato não liga a nada: a solicitação continua "aguardando". | [IA>U] 06/12/2026 (versão 3) |
| RN-12 | A resposta preparada (RN-08) ganha, no fim do corpo, uma linha "---", a pergunta "Sua demanda foi entregue?" e dois links, "Sim:" e "Não:". Cada link abre um e-mail pronto para a caixa de solicitações com: **assunto** = "Confirmação de entrega: " + Sim ou Não + " · Ref. " + código da solicitação + " · " + assunto original; **corpo** = "Sim, a minha demanda foi entregue." ou "Não, a minha demanda não foi entregue.", e a frase "Envie este e-mail sem mudar o assunto". | [IA>U] 06/12/2026 (versão 3) |
