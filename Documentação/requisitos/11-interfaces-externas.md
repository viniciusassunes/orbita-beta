# 11 · Interfaces externas

> **Para que serve:** descrever como o sistema conversa com o que está fora dele, e o que ainda falta definir.
> **Quem lê:** desenvolvimento, operação e equipe de tecnologia.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção) · requisitos de interface externa

## I-01 · Caixa de solicitações
| Item | Definição |
|---|---|
| Direção | Leitor → caixa. |
| Operação | Somente leitura (RN-03). |
| O que é lido | A primeira mensagem de cada conversa da caixa de entrada, com os campos de `09-dicionario-de-dados.md`. |
| Limites | Quantidade máxima por busca e tamanho máximo do corpo, na configuração do ambiente (RF-01). |
| Forma de acesso e autenticação | a definir. Sem insumo: a caixa institucional e o jeito de acessá-la serão definidos pela equipe de tecnologia (ADR-02). |
| Limites da caixa institucional (volume, frequência de leitura) | a definir. Sem insumo: ainda não há caixa institucional. |

### O que o servidor de e-mail precisa atender
Funcionamento exigido de qualquer servidor de e-mail que hospede a caixa de solicitações. Vem do que a versão 1 comprovou; o comportamento do servidor usado no protótipo está em `../prototipo/03-testes-realizados.md` (observações).

| ID | Funcionamento | Tipo | Ligação |
|---|---|---|---|
| I-01.1 | Permitir pedir só as conversas que tenham um termo no assunto ou no corpo, com vários termos na mesma busca (um ou outro). | exigência | RF-01, R-06 |
| I-01.2 | Na busca, não diferenciar acentos nem maiúsculas. Se o servidor diferenciar, o leitor precisa pedir também as variações sem acento. | exigência | RN-01 |
| I-01.3 | Termo dentro de outra palavra (ex.: "alinhamento" dentro de "desalinhamento"): a RN-01 aceita; a busca do servidor pode achar só palavras inteiras. | a definir: aceitar a limitação ou exigir busca por parte de palavra | RN-01, R-08 |
| I-01.4 | Informar a data e a hora de recebimento de cada mensagem. A ordem em que o servidor devolve as conversas não importa: o Órbita ordena pela data da mensagem original. | exigência | RN-04 |
| I-01.5 | Mensagem removida da caixa deixa de ser devolvida na leitura seguinte. | exigência | RF-08 |
| I-01.6 | Termo que não existe na caixa devolve lista vazia, sem erro. | exigência | RF-06 |
| I-01.7 | Aceitar um limite de quantidade de conversas por leitura. Se o servidor cortar pela última atividade da conversa, uma conversa com mensagem original mais nova pode ficar de fora. | exigência (limite); a definir (critério de corte) | RF-01, R-09 |
| I-01.8 | Ler sem alterar nada na caixa: não marcar como lida, não mover, não apagar. | exigência | RN-03 |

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

Como cada interface foi feita no protótipo: `../prototipo/01-correspondencia.md`.
