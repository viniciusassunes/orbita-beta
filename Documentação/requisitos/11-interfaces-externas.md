# 11 · Interfaces externas

> **Para que serve:** descrever como o sistema conversa com o que está fora dele, e o que ainda falta definir.
> **Quem lê:** desenvolvimento, operação e equipe de tecnologia.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção) · requisitos de interface externa

## I-01 · Caixa de solicitações
| Item | Definição |
|---|---|
| Direção | Leitor → caixa. |
| Operação | Somente leitura (RN-03). |
| O que é lido | A primeira mensagem de cada conversa da caixa de entrada, com os campos de `09-dicionario-de-dados.md`. Versão 3: também as confirmações de entrega (todas as mensagens das conversas de confirmação), lidas à parte (RF-13). |
| Limites | Quantidade máxima por busca e tamanho máximo do corpo, na configuração do ambiente (RF-01). |
| Forma de acesso e autenticação | a definir. Sem insumo: a caixa institucional e o jeito de acessá-la serão definidos pela equipe de tecnologia (ADR-02). |
| Limites da caixa institucional (volume, frequência de leitura) | a definir. Sem insumo: ainda não há caixa institucional. |

### O que o servidor de e-mail precisa atender
Funcionamento exigido de qualquer servidor de e-mail que hospede a caixa de solicitações. Vem do que a versão 1 comprovou; o comportamento do servidor usado no protótipo está em `../prototipo/03-testes-realizados.md` (observações).

| ID | Funcionamento | Tipo | Ligação |
|---|---|---|---|
| I-01.1 | Permitir pedir só as conversas que tenham um termo no assunto ou no corpo, com vários termos na mesma busca (um ou outro). | exigência | RF-01, R-06 |
| I-01.2 | Na busca, não diferenciar acentos nem maiúsculas. Se o servidor diferenciar, o leitor precisa pedir também as variações sem acento. Comprovado: a busca pelo canal de integração pode diferenciar mesmo quando a tela do serviço não diferencia (T-22). | exigência | RN-01, R-17 |
| I-01.3 | Termo dentro de outra palavra (ex.: "alinhamento" dentro de "desalinhamento"): a RN-01 aceita; a busca do servidor pode achar só palavras inteiras. | a definir: aceitar a limitação ou exigir busca por parte de palavra | RN-01, R-08 |
| I-01.4 | Informar a data e a hora de recebimento de cada mensagem. A ordem em que o servidor devolve as conversas não importa: o Órbita ordena pela data da mensagem original. | exigência | RN-04 |
| I-01.5 | Mensagem removida da caixa deixa de ser devolvida na leitura seguinte. | exigência | RF-08 |
| I-01.6 | Termo que não existe na caixa devolve lista vazia, sem erro. | exigência | RF-06 |
| I-01.7 | Aceitar um limite de quantidade de conversas por leitura. Se o servidor cortar pela última atividade da conversa, uma conversa com mensagem original mais nova pode ficar de fora. | exigência (limite); a definir (critério de corte) | RF-01, R-09 |
| I-01.8 | Ler sem alterar nada na caixa: não marcar como lida, não mover, não apagar. | exigência | RN-03 |
| I-01.9 | Dar a cada mensagem um código único e estável, que não muda entre leituras. | exigência (versão 3) | RN-11 |
| I-01.10 | Permitir excluir da busca as mensagens com um termo no assunto, e buscar só por termo no assunto. | exigência (versão 3; atendida no protótipo pedindo as formas com e sem acento, T-22) | RN-10, RF-13 |
| I-01.11 | Devolver remetente e destinatário em texto simples. Se vierem codificados (ex.: sinais trocados por códigos), o leitor decodifica antes de comparar. | exigência (versão 3; no protótipo chegaram codificados, T-22) | RN-11, R-17 |

## I-02 · Canal de entrega (leitor → tela)
| Item | Definição |
|---|---|
| Direção | Tela pede; leitor responde. |
| Conteúdo | A resposta do leitor (`09-dicionario-de-dados.md`), só com e-mails identificados (RN-05). |
| Tempo máximo de espera | Configuração do ambiente (RNF-04). |
| Endereço do leitor | Configuração do ambiente; fora do repositório. |
| Controle de acesso | a definir. Sem insumo: segurança fora do MVP (ADR-02); risco em R-01. |

## I-03 · Usuário
A tela e a capa estão em `../design/04-fluxos-de-tela.md`.

## I-04 · Serviço de e-mail do usuário (versão 2)
Programa ou site de e-mail em que o usuário escreve e envia os próprios e-mails. O Órbita só abre a tela de escrever dele, já preenchida; quem envia é o usuário (RF-10).

| Item | Definição |
|---|---|
| Direção | Tela → serviço de e-mail (abertura em nova aba). |
| Operação | Abrir a escrita de um e-mail novo com para, assunto e corpo preenchidos (RN-08). Nenhum envio automático. |
| Conta | A conta que responde é configuração do ambiente. Vazia = a conta padrão do usuário naquele navegador. |
| Forma de acesso e autenticação | A do próprio usuário no serviço de e-mail. Na produção: a definir pela equipe de tecnologia (ADR-02). |

### O que o serviço de e-mail precisa atender
Vem da versão 2. O comportamento do serviço usado no protótipo está em `../prototipo/03-testes-realizados.md` (observações da versão 2, T-11 a T-19).

| ID | Funcionamento | Tipo | Ligação |
|---|---|---|---|
| I-04.1 | Abrir a escrita de um e-mail a partir de um endereço, com para, assunto e corpo preenchidos. | exigência (atendida no protótipo, T-13) | RF-10 |
| I-04.2 | Manter acentos, símbolos e quebras de linha do corpo. | exigência (atendida no protótipo, T-15) | RN-08 |
| I-04.3 | Permitir escolher a conta que abre, quando o usuário tem mais de uma, e avisar quando a conta pedida não estiver disponível. | exigência (no protótipo: escolha atendida só com login na conta; sem login, abre outra conta sem avisar, T-14) | RF-10, R-11 |
| I-04.4 | Tamanho máximo do corpo que chega preenchido. | a definir. No protótipo, medido no T-16: o limite é do endereço de abertura (entre ~7.200 e ~8.400 caracteres codificados); acima dele, não abre | R-12 |
| I-04.5 | A resposta entrar na mesma conversa da solicitação. | a definir: no protótipo, a abertura preenchida cria um e-mail novo, fora da conversa (T-13); ver R-10 | R-10 |
| I-04.6 | Transformar em link clicável um endereço escrito no corpo, para o solicitante conseguir clicar em Sim ou Não. | exigência (versão 3; atendida no protótipo, T-22) | RF-12 |
| I-04.7 | Esconder o endereço do link atrás de uma palavra (ex.: botão "Sim"). | a definir: a abertura preenchida só aceita texto puro; os links aparecem longos (R-14). Resolver quando o Órbita enviar a resposta | RF-12, R-14 |

Como cada interface foi feita no protótipo: `../prototipo/01-correspondencia.md`.
