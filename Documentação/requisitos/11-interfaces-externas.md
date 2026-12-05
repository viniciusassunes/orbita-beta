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
