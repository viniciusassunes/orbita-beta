# 01 · Implantação e configuração

> **Para que serve:** dizer como pôr o sistema no ar em qualquer ambiente e o que configurar.
> **Quem lê:** desenvolvimento, operação e equipe de tecnologia.
> **Referência:** ISO/IEC 20000-1 (só nomes de seção) · implantação de serviço

## Passos (qualquer ambiente)
1. Publicar o leitor com acesso **somente leitura** à caixa de solicitações (I-01).
2. Conferir se o leitor encontra os e-mails com palavra-chave.
3. Preencher a configuração do ambiente (tabela abaixo).
4. Disponibilizar a capa e a tela aos usuários.
5. Abrir a Solicitação e conferir o e-mail mais recente (UC-01).
6. No navegador dos usuários, entrar na conta que responde e conferir se "Responder via e-mail" abre a resposta preenchida nessa conta (UC-02, R-11).
7. Registrar a versão em `03-notas-de-versao.md`.
8. Ao encerrar o uso (apresentação ou teste), desativar o leitor (R-01).

## Configuração do ambiente
| Item | Obrigatório | Regra |
|---|---|---|
| Endereço do leitor | não | Vazio = modo exemplo (RF-07). Nunca vai para o repositório. |
| Lista de palavras-chave | sim | Nunca vazia (RN-06). |
| Quantidade máxima por busca | sim | Limite de leitura (RF-01). |
| Tamanho máximo do corpo | sim | Limite de leitura (RF-01). |
| Tempo máximo de espera | sim | Depois dele, erro E01 (RNF-04). |
| Conta que responde | não | Conta do serviço de e-mail usada para responder (RF-10, I-04). Vazia = conta padrão do usuário no navegador (R-11). |

Hoje, no protótipo, o endereço do leitor, a lista de palavras-chave e a conta que responde são configuração; os limites ainda estão no código (`../arquitetura/10-visao-ambientes.md`).

## No ambiente real
Sem insumo: ainda não há ambiente real. Quem implanta, onde e com que aprovação será definido pela equipe de tecnologia (ADR-02).

Passo a passo do protótipo, com as ferramentas: `../prototipo/04-como-rodar.md`.
