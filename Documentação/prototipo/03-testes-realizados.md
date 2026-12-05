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
| T-06 · Lista vazia | RN-06, E03 | Trocar o valor de `PALAVRAS_CHAVE` por `;` (o Apps Script não aceita valor vazio; `;` vira lista vazia), clicar em "Buscar solicitação" e depois devolver o valor. | A tela mostrou o aviso do E03. | 05/12/2026 |

O T-05 foi retirado (ADR-16); os números não são reaproveitados.

## Testes da versão 1 (executados em 05/12/2026)
Antes de todos: o `Codigo.gs` da versão 1 publicado em Gerenciar implantações → ✏ → Nova versão (mesmo link); `PALAVRAS_CHAVE` = `reunião;alinhamento`. Os e-mails saem de uma conta de teste para a caixa de teste. Tudo no computador (ADR-16).

### T-07 · Ordem cronológica · RN-04, R-07
- **Objetivo:** provar que aparece o e-mail de mensagem original mais nova, mesmo que um mais antigo receba resposta.
- **E-mails de teste:**
  - A · assunto "Reunião A" · corpo "Olá, equipe. Pedido de teste A."
  - B · assunto "Reunião B" · corpo "Olá, equipe. Pedido de teste B."
  - Resposta no A · corpo "Resposta de teste no pedido A." · enviada de fora da caixa de teste (pela conta que mandou o A)
- **Passos:**
  1. Enviar o e-mail A.
  2. Esperar 1 minuto e enviar o e-mail B.
  3. Na conta que enviou o A (fora da caixa de teste), responder o A com o corpo da resposta. Resposta enviada pela própria caixa de teste não sobe a conversa e não testa nada.
  4. Conferir no Gmail da caixa de teste que a conversa A subiu para o topo.
  5. Abrir a Solicitação e clicar em "Buscar solicitação".
- **Resultado esperado:** a tela mostra o B. O A não aparece, mesmo com a resposta mais nova.
- **Resultado (05/12/2026): passou.** A resposta externa fez a conversa A subir no Gmail, e a tela mostrou o B.

### T-08 · Palavra-chave atrás de e-mails sem palavra-chave · RF-01, R-06
- **Objetivo:** provar que o limite de quantidade vale depois do filtro de palavra-chave.
- **E-mails de teste:**
  - C · assunto "Alinhamento C" · corpo "Olá, equipe. Pedido de teste C."
  - X1 · assunto "Aviso X1" · corpo "Mensagem de teste sem termo cadastrado."
  - X2 · assunto "Aviso X2" · corpo "Mensagem de teste sem termo cadastrado."
- **Passos:**
  1. Enviar o e-mail C.
  2. Enviar depois o X1 e o X2.
  3. No editor do Apps Script, trocar `var LIMITE = 20;` por `var LIMITE = 1;` e salvar (sem publicar).
  4. Rodar a função `testar`.
  5. Ler o registro de execução.
  6. Voltar a `var LIMITE = 20;` e salvar.
- **Resultado esperado:** `itens` traz 1 e-mail, com palavra-chave; nunca o X1 nem o X2. Na versão 0, com o limite 1, viria vazio.
- **Resultado (05/12/2026): passou.** `itens` trouxe só "Alinhamento C"; X1 e X2 não vieram. `LIMITE` voltou a 20.

### T-09 · Acento na busca da caixa · R-08
- **Objetivo:** descobrir se a busca do Gmail ignora acentos.
- **E-mails de teste:**
  - D · assunto "Reunião D" · corpo "Olá, equipe. Pedido de teste D."
- **Passos:**
  1. Enviar o e-mail D.
  2. No campo de busca do Gmail da caixa de teste, digitar `reuniao` (sem acento) e buscar.
- **Resultado esperado:** só registrar. D aparece → a busca do Gmail ignora acentos e o R-08 perde a parte de acentos. D não aparece → a limitação fica confirmada.
- **Resultado (05/12/2026):** a busca do Gmail ignora acentos: `reuniao` achou "Reunião A", "Reunião B" e "Reunião D". O R-08 ficou só com a parte de palavra inteira.

### T-10 · Rodada de regressão · RF-01 a RF-04, RF-08, RN-06
- **Objetivo:** provar que a versão 1 não quebrou o que a versão 0 já fazia.
- **E-mails de teste:** os mesmos dos testes T-01, T-02, T-04 e T-06 (tabela acima).
- **Passos:**
  1. Repetir o T-01, o T-02, o T-04 e o T-06 como estão na tabela acima.
- **Resultado esperado:** os mesmos resultados da versão 0, com um ajuste: onde aparecia "Nenhum e-mail recebido.", agora aparece "Nenhuma solicitação encontrada." (texto trocado na versão 1).
- **Resultado (05/12/2026): passou no que foi repetido.** A tela mostrou "Reunião D" (o mais novo com palavra-chave) e nenhum "Aviso X" (T-01, T-02). Com `PALAVRAS_CHAVE` = `;`, a tela mostrou o aviso do E03, e o valor voltou para `reunião;alinhamento` (T-06).
- **Complemento (05/12/2026, 23:30): tela vazia com o texto novo passou.** `PALAVRAS_CHAVE` = `palavrainexistente` (nenhum e-mail da caixa tem esse termo), clique em "Buscar solicitação": a tela mostrou "Nenhuma solicitação encontrada.". Depois o valor voltou para `reunião;alinhamento`.
- **Complemento (05/12/2026, 23:32): T-04 repetido e passou.** Com "Reunião D" na tela, a conversa foi apagada no Gmail (foi para a Lixeira) e, sem recarregar a página, "Buscar solicitação" trocou o cartão pelo próximo mais novo com palavra-chave, "Alinhamento C". Com isso, o T-10 fica completo.

## Observações do teste
- Comportamento do Gmail na versão 1 (registrado para a futura troca de servidor de e-mail; exigências neutras em `../requisitos/11-interfaces-externas.md`, I-01.1 a I-01.8):
  1. A busca aceita vários termos em OR (`in:inbox ("reunião" OR "reuniao" OR "alinhamento")`) e devolve só as conversas com algum deles (T-08).
  2. A busca ignora acentos: `reuniao` achou "Reunião A", "Reunião B" e "Reunião D" (T-09).
  3. A busca ignora maiúsculas: `reuniao` achou assuntos com "Reunião" (T-09).
  4. A busca acha palavras inteiras, não parte de palavra. Fonte: comportamento conhecido do Gmail; não testado no protótipo (R-08).
  5. A ordem do Gmail é pela última atividade da conversa: uma resposta vinda de fora faz a conversa subir (T-07).
  6. Resposta enviada pela própria caixa de teste não faz a conversa subir (T-07).
  7. Conversa apagada vai para a Lixeira e deixa de entrar na busca da caixa de entrada na hora, sem atraso perceptível (T-04, complemento 23:32).
  8. Termo que não existe na caixa: a busca devolve zero conversas, sem erro; o leitor responde com lista vazia e a tela mostra o aviso de vazio (complemento 23:30).
- O remetente e o destinatário da caixa de teste apareceram com nome e endereço reais das contas (R-04).
- T-02 e T-04 registram o texto que existia na versão 0 ("Nenhum e-mail recebido."). Na versão 1 o texto passou a ser "Nenhuma solicitação encontrada." [U] 05/12/2026.
