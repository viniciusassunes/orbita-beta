# 01 · Correspondência: documentação neutra × protótipo

> **Para que serve:** dizer, peça por peça, o que a documentação neutra descreve e como isso foi feito no protótipo. É a ponte para a ida à produção.
> **Quem lê:** devs, designers e equipe de tecnologia.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · correspondências

A documentação neutra (`../requisitos/`, `../design/`, `../arquitetura/`) vale para qualquer lugar e não cita ferramenta. Esta pasta registra só o protótipo (ADR-14). Na produção, a coluna "Protótipo" é trocada pela implementação real e as duas camadas viram uma só.

## Peças
| Peça (documentação neutra) | Protótipo (teste) | Produção |
|---|---|---|
| Caixa de solicitações | Conta Gmail pessoal de teste, caixa de entrada (`in:inbox`). | Caixa institucional dedicada (ADR-02). Forma de acesso: a definir pela equipe de tecnologia. |
| Leitor somente leitura | Google Apps Script (`Protótipo/apps-script/Codigo.gs`), com o serviço GmailApp. | a definir |
| Canal de entrega (leitor → interface) | Link de app da web (termina em `/exec`), resposta JSON ou JSONP. | a definir |
| Interface | Capa e tela em HTML, CSS e JavaScript puros, abertas por duplo clique, sem servidor. | a definir |
| Configuração do ambiente | `Protótipo/assets/js/config.js` (`leitorUrl`), fora do Git; modelo em `config.exemplo.js`. | a definir |
| Lista de palavras-chave | `PALAVRAS_CHAVE` dentro do `Codigo.gs` (mudar para configuração está no backlog). | configuração do ambiente |
| Repositório de código | GitHub, `viniciusassunes/orbita-beta` (público), ramo `main`. | a definir |

## Parâmetros
| Parâmetro (documentação neutra) | Valor no protótipo | Produção |
|---|---|---|
| Palavras-chave vigentes | "Encontro XYZ" e "Documento XYZ" (fictícias). | a definir |
| Quantidade lida por busca | 20 conversas (`LIMITE`). | a definir |
| Unidade lida | primeira mensagem de cada conversa. | a definir |
| Tamanho máximo do corpo | 6000 caracteres (`CORPO_MAX`). | a definir |
| Tempo máximo de espera pelo leitor | 20 s (`app.js`). | a definir |

## Figuras
| Figura | Camada |
|---|---|
| Figura 1 · visão lógica | neutra |
| Figura 5 · fluxo de telas | neutra |
| Figura 7 · modelo de dados | neutra (pendente: tirar os nomes técnicos de campo) |
| Figuras 2, 3, 4 e 6 · contexto, componentes, fluxo e ambientes | protótipo (pendente: versões neutras) |

Todas as figuras foram geradas no Gemini.
