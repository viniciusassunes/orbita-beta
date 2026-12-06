# 01 · Correspondência: documentação neutra × protótipo

> **Para que serve:** dizer, peça por peça, o que a documentação neutra descreve e como isso foi feito no protótipo. É a ponte para a ida à produção.
> **Quem lê:** design, desenvolvimento e equipe de tecnologia.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · correspondências

A documentação neutra (`../requisitos/`, `../design/`, `../arquitetura/`, `../operacao/`, `../usuario/`) vale para qualquer lugar e não cita ferramenta. Esta pasta registra só o protótipo (ADR-14). Na produção, a coluna "Protótipo" é trocada pela implementação real e as duas camadas viram uma só.

## Peças
| Peça (documentação neutra) | Protótipo (teste) | Produção |
|---|---|---|
| Equipe de atendimento | Equipe fictícia, só no e-mail de exemplo (`atendimento@example.com`). | a definir |
| Caixa de solicitações | Conta Gmail pessoal de teste, caixa de entrada (`in:inbox`). | Caixa institucional dedicada (ADR-02). Forma de acesso: a definir pela equipe de tecnologia. |
| Leitor somente leitura | Google Apps Script (`Protótipo/apps-script/Codigo.gs`), com o serviço GmailApp. | a definir |
| Canal de entrega (leitor → interface) | Link de app da web (termina em `/exec`), resposta JSON ou JSONP. | a definir |
| Interface | Capa e tela em HTML, CSS e JavaScript puros, abertas por duplo clique, sem servidor. | a definir |
| Configuração do ambiente | `Protótipo/assets/js/config.js` (`leitorUrl` e `contaResposta`), fora do Git; modelo em `config.exemplo.js`. | a definir |
| Serviço de e-mail do usuário (I-04) | Gmail na web: tela de escrever aberta por endereço (`https://mail.google.com/mail/?view=cm&fs=1&to=…&su=…&body=…`), com cada valor codificado (`encodeURIComponent`). Versão 2. | a definir (envio direto numa versão posterior à 3) |
| Conta que responde | `contaResposta` no `config.js`: endereço da caixa de teste, enviado como `authuser=` no endereço do Gmail. Vazio = conta padrão do navegador. | configuração do ambiente |
| Pergunta de entrega e confirmação (versão 3) | Links Sim e Não no fim do corpo da resposta: cada um é outro endereço `view=cm` do Gmail, para a caixa de teste, com o assunto e o corpo da RN-12 codificados. A resposta inteira é codificada de novo dentro do endereço da resposta. | a definir (resposta com botões, enviada pelo Órbita) |
| Código da solicitação (versão 3) | `getId()` da primeira mensagem da conversa no Gmail (16 caracteres hexadecimais, ex.: `1a2493067081b7f3`). | a definir |
| Endereço da caixa para a confirmação | `contaResposta` do `config.js`; vazio = primeiro endereço do campo `para` da solicitação. | configuração do ambiente |
| Lista de palavras-chave | Propriedade do script `PALAVRAS_CHAVE` no projeto do Apps Script (Configurações do projeto → Propriedades do script), valores separados por `;`. Fica no leitor, fora do código e fora da URL. [IA>U] 05/12/2026 | configuração do ambiente |
| Fonte da marca | Monument Extended Light (`assets/fonts/monument-extended-light.ttf`), fonte comercial, fora do Git. | a definir |
| Repositório de código | GitHub, `viniciusassunes/orbita-beta` (público), ramo `main`. | a definir |

## Parâmetros
| Parâmetro (documentação neutra) | Valor no protótipo | Produção |
|---|---|---|
| Palavras-chave vigentes | "reunião" e "alinhamento", gravadas como `reunião;alinhamento` (05/12/2026; as anteriores não batiam com o e-mail de teste). | a definir |
| Quantidade lida por busca | 20 conversas (`LIMITE`). | a definir |
| Unidade lida | primeira mensagem de cada conversa. | a definir |
| Busca na caixa (versão 1) | `in:inbox` com as palavras-chave em OR, cada uma em minúsculas e sem acento, entre aspas (`montarBusca_`). A busca do Gmail acha palavras inteiras (R-08) e ignora acentos (T-09, 05/12/2026). | a definir |
| Critério de ordem (versão 1) | `getDate()` da primeira mensagem da conversa, decrescente, feito no leitor (RN-04). | a definir |
| Tamanho máximo do corpo | 6000 caracteres (`CORPO_MAX`). | a definir |
| Tempo máximo de espera pelo leitor | 20 s (`app.js`); aviso: "O leitor não respondeu em 20 segundos." | a definir |
| Busca de solicitações (versão 3) | a busca da versão 1 + ` -subject:"confirmação de entrega" -subject:"confirmacao de entrega"` (com e sem acento, R-17); e `ehConfirmacao_` descarta no código o que escapar (RN-10). | a definir |
| Busca de confirmações (versão 3) | `in:inbox (subject:"confirmação de entrega" OR subject:"confirmacao de entrega")`, até 50 conversas (`LIMITE_CONFIRMACOES`), todas as mensagens de cada conversa. | a definir |
| Tamanho máximo da resposta | sem limite na tela [U]. Limite do endereço do Gmail medido no T-16: entre ~7.200 e ~8.400 caracteres codificados (~3.750 caracteres de texto com acentos abre; ~4.375 dá erro 400) (R-12). Na versão 3, a pergunta de entrega ocupa cerca de 1.000 caracteres a mais (resposta com assunto curto, T-22): o texto possível diminui (R-14). | a definir |

## Por que a lista fica no leitor, e não no `config.js`
Se a tela mandasse as palavras-chave na chamada, elas iriam em claro na URL e quem tivesse o link poderia pedir qualquer palavra (até uma letra só) e receber a caixa inteira, quebrando a RN-05. Nas Propriedades do script, só quem edita o leitor muda a lista.

## Ambientes
| Ambiente (documentação neutra) | Protótipo |
|---|---|
| Local | Mac do dono do projeto; capa e tela abertas por duplo clique, com `leitorUrl` vazio. |
| Teste | Gmail pessoal de teste + leitor publicado como app da web, com a propriedade `PALAVRAS_CHAVE`; `leitorUrl` com o link do leitor de teste. |
| Real | não existe. |

Solicitante de teste: outra conta Gmail pessoal, aberta numa janela própria do navegador (uma janela por conta) [U] 06/12/2026.

## Restrições do protótipo
Saíram dos requisitos neutros (ADR-14). Valem só aqui.

| ID | Restrição | Referência |
|---|---|---|
| RNF-01 | HTML, CSS e JavaScript puros, sem framework nem biblioteca. | ADR-06 |
| RNF-03 | A capa e a tela abrem por duplo clique, como arquivos locais, sem servidor. | — |
| RNF-05 | A caixa de teste é um Gmail pessoal com e-mails fictícios. | ADR-03 |

## Figuras
Numeração: figuras neutras de 1 a 6, na ordem de leitura; figuras do protótipo de P1 a P4.

| Figura | Onde | Camada |
|---|---|---|
| 1 · modelo de dados | `../requisitos/09-dicionario-de-dados.md` | neutra |
| 2 · fluxo de telas | `../design/04-fluxos-de-tela.md` | neutra |
| 3 · visão lógica (faz o papel do contexto neutro) | `../arquitetura/04-visao-contexto.md` | neutra |
| 4 · componentes | `../arquitetura/05-visao-componentes.md` | neutra |
| 5 · fluxo da solicitação | `../arquitetura/06-visao-fluxo.md` | neutra |
| 6 · ambientes | `../arquitetura/10-visao-ambientes.md` | neutra |
| P1 a P4 · contexto, componentes, fluxo e ambientes | `02-implementacao-tecnica.md` | protótipo |

Todas as figuras foram geradas no Gemini; nos documentos neutros, a fonte aparece como "elaboração própria".
