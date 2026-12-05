# 03 · Testes realizados no protótipo

> **Para que serve:** registrar como cada teste foi feito de verdade, com as ferramentas, para comparar na ida à produção.
> **Quem lê:** design, desenvolvimento e equipe de tecnologia.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção) · verificação

Método neutro, estado e critério de pronto: ver `../requisitos/07-verificacao-e-evidencias.md`. Aqui fica só o teste feito no protótipo.

## Ambiente do teste
- Caixa: conta Gmail pessoal de teste, com e-mails fictícios (example.com).
- Leitor: `Codigo.gs` publicado como app da web (ver `04-como-rodar.md`, passo 1).
- Interface: `entrada.html` e `solicitacao.html` abertas por duplo clique no navegador do computador, com `leitorUrl` preenchido no `config.js`.

## Testes
| Teste | Requisito | Como foi feito | Resultado | Data |
|---|---|---|---|---|
| T-01 · Leitura real | RF-01, RF-03, RF-04 | Abrir a Solicitação com o leitor de teste configurado. | A tela recebeu os e-mails por JSONP e mostrou o e-mail de teste mais recente, com todos os campos do dicionário de dados. | 05/12/2026 |
| T-02 · Filtro | RF-02 | Enviar à caixa de teste um e-mail com palavra-chave e outro sem, e abrir a Solicitação. | O e-mail com palavra-chave apareceu; o sem palavra-chave não apareceu, e a tela mostrou "Nenhum e-mail recebido." | 05/12/2026 (lista no código) |
| T-02b · Filtro com a lista na configuração | RF-02 | Repetir o T-02 com a lista na propriedade do script `PALAVRAS_CHAVE` (valor `reunião;alinhamento`), depois de publicar nova versão em Gerenciar implantações (mesmo link). | O e-mail com palavra-chave apareceu na tela. O caso sem palavra-chave não foi repetido; vale o do T-02. | 05/12/2026 |
| T-03 · Botão Buscar | RF-08 | Clicar em "Buscar solicitação" no modo exemplo e com o leitor de teste. | O botão desativou, mostrou "Buscando…", trocou o cartão inteiro (sem acumular) e voltou a "Buscar solicitação". | 05/12/2026 |
| T-04 · Teste de leitura | RF-08 | Apagar no Gmail o e-mail que estava na tela e clicar em "Buscar solicitação". | O e-mail sumiu da tela, que passou a mostrar "Nenhum e-mail recebido." | 05/12/2026 |
| T-05 · Celular simulado | R-05 | Abrir a Solicitação na simulação de celular do navegador, com o leitor de teste. | O leitor não respondeu em 20 s, duas vezes. No computador, respondeu normalmente. Celular real: no backlog. | 05/12/2026 |
| T-06 · Lista vazia | RN-06, E03 | Trocar o valor de `PALAVRAS_CHAVE` por `;` (o Apps Script não aceita valor vazio; `;` vira lista vazia), clicar em "Buscar solicitação" e depois devolver o valor. | A tela mostrou o aviso do E03. | 05/12/2026 |

## Observações do teste
- O remetente e o destinatário da caixa de teste apareceram com nome e endereço reais das contas (R-04).
