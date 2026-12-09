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
- Comportamento do Gmail na versão 2 (resposta; exigências neutras em `../requisitos/11-interfaces-externas.md`, I-04.1 a I-04.5):
  1. O endereço `view=cm` abre a tela de escrever com Para, Assunto e corpo preenchidos (T-13).
  2. `authuser=` com o endereço da caixa de teste abre a escrita nessa conta (T-13).
  3. A resposta enviada pela tela de escrever é um e-mail novo: chega ao solicitante separada da conversa do pedido, mesmo com "Re:" e o mesmo assunto (T-13).
  4. Sem `authuser=`, a escrita abre na conta padrão do perfil do navegador (`/mail/u/0`) (T-14).
  5. `authuser=` só vale se a conta pedida tiver login no perfil do navegador em uso; se não tiver, o Gmail ignora sem avisar e abre na conta com login, sem pedir login (T-14).
  6. A tela de escrever salva um rascunho sozinha assim que abre preenchida; descartar a aba sem enviar deixa o rascunho na conta (T-14).
  7. Acentos, cedilha, travessão, aspas, `&`, `%`, `#`, `+`, `=`, `/`, `?` e quebras de linha chegam íntegros no assunto e no corpo, com cada valor codificado no endereço (T-15).
  8. O endereço de escrever aceita até ~7.200 caracteres (codificado); acima de ~8.400 devolve "Bad Request Error 400" e não abre nada (T-16).
  9. Chrome: com pop-ups bloqueados, a aba do Gmail aberta pelo clique em "Enviar resposta" abre mesmo assim (T-17). Comportamento do navegador, não do Gmail.
  10. Ao enviar pela tela de escrever aberta por endereço, o Gmail fecha a aba sozinho e o navegador volta para a aba anterior (T-19).
- Comportamento do Gmail na versão 3 (confirmação de entrega; exigências neutras em `../requisitos/11-interfaces-externas.md`, I-01.9, I-01.10, I-04.6, I-04.7):
  1. Um endereço `https://…` escrito no corpo da tela de escrever chega ao destinatário como link clicável (T-22 passo 5).
  2. O ponto final colado no fim do endereço fica fora do link: o corpo da confirmação chega sem o "." da última frase (T-22 passos 4 e 6).
  3. A tela de escrever só aceita texto puro: não dá para esconder o endereço atrás da palavra "Sim" (R-14).
  4. O endereço `view=cm` dentro de outro endereço `view=cm` (codificado duas vezes) funciona: o link do solicitante abre a confirmação com Para, Assunto ("·" e acentos íntegros) e corpo certos (T-22 passo 6).
  5. Na conta do solicitante, o link abre a conta da janela em que o e-mail foi aberto (uma janela por conta) (T-22 passo 6).
  6. Ao enviar a confirmação, a aba fecha sozinha, como na resposta (T-22 passo 6).
  7. O código da mensagem (`getId()`) tem 16 caracteres hexadecimais (`1a2493067081b7f3`).
  8. **A busca do leitor (Apps Script) trata acento diferente da busca na tela do Gmail:** `subject:"confirmacao de entrega"` (sem acento) acha o e-mail na tela, mas no `GmailApp.search` devolve 0; com acento, devolve 1 (T-22 passo 7). Por isso a busca do leitor leva as duas formas.
  9. **O remetente pode vir "escapado":** `getFrom()` devolveu `"Nome" &lt;endereço&gt;` (com `&lt;`/`&gt;`/`&quot;` no lugar de `<`, `>`, `"`), e `getTo()` também, quando o nome vem entre aspas. O leitor desfaz isso antes de comparar (`desescapar_`).
  10. Uma confirmação enviada pela própria caixa para ela mesma aparece na caixa de entrada (T-24 b).
- O remetente e o destinatário da caixa de teste apareceram com nome e endereço reais das contas (R-04).
- T-02 e T-04 registram o texto que existia na versão 0 ("Nenhum e-mail recebido."). Na versão 1 o texto passou a ser "Nenhuma solicitação encontrada." [U] 05/12/2026.

## Testes da versão 2 (executados em 06/12/2026; T-20 em 08/12/2026; T-21 e o passo 2 do T-18 em 09/12/2026)
Nos testes abaixo, "Enviar resposta" é o nome que o botão tinha quando eles rodaram; desde 06/12/2026 ele se chama "Responder via e-mail" [U].
Antes de todos:
- O leitor (`Codigo.gs`) **não muda** na versão 2: nada a publicar no Apps Script.
- No `config.js`, `contaResposta` = endereço da caixa de teste (passo 2.4 de `04-como-rodar.md`).
- No navegador, a caixa de teste e a conta que envia os pedidos (o "solicitante de teste") com login feito.
- `PALAVRAS_CHAVE` = `reunião;alinhamento`. Tudo no computador (ADR-16).
- Em cada teste, registrar também **como o Gmail se comportou** (vai para "Observações do teste").

### T-11 · Abrir e cancelar a resposta · RF-09
- **Passos:**
  1. Abrir a Solicitação com um e-mail na tela.
  2. Clicar em "Responder solicitação".
  3. Escrever "Teste de cancelar".
  4. Clicar em "Cancelar".
  5. Clicar de novo em "Responder solicitação".
- **Resultado esperado:** no passo 2, o botão some e abre a caixa com o cursor dentro, mais o aviso "Para: … · Assunto: Re: …". No passo 4, a caixa fecha. No passo 5, a caixa abre vazia.
- **Resultado (06/12/2026): passou.**

### T-12 · Resposta vazia · RN-07, E05
- **Passos:**
  1. Abrir a resposta.
  2. Clicar em "Enviar resposta" sem escrever nada.
  3. Digitar só espaços e Enter, e clicar de novo.
- **Resultado esperado:** nos dois cliques, aparece "Escreva a resposta antes de enviar.", nenhuma aba nova abre e o cursor volta para a caixa.
- **Resultado (06/12/2026): passou.** O envio foi bloqueado e o Gmail não abriu.

### T-13 · Resposta de verdade · RF-10, RN-08, R-10, R-11
- **E-mail de teste:** E · assunto "Reunião E" · corpo "Olá, equipe. Pedido de teste E." · enviado pelo solicitante de teste.
- **Passos:**
  1. Enviar o e-mail E.
  2. Na Solicitação, clicar em "Buscar solicitação": deve aparecer "Reunião E".
  3. Abrir a resposta, escrever "Recebido. Resposta de teste E." e clicar em "Enviar resposta".
  4. Na nova aba, conferir: conta (canto de cima) = caixa de teste; Para = solicitante de teste; Assunto = "Re: Reunião E"; corpo = o texto.
  5. Enviar pelo Gmail.
  6. Na conta do solicitante de teste, abrir a caixa de entrada.
  7. Voltar à Solicitação e clicar em "Buscar solicitação".
- **Resultado esperado:** passo 4 confere tudo. Passo 6: a resposta chegou. Passo 7: a tela continua com "Reunião E" (R-13).
- **Registrar:** a resposta entrou na mesma conversa do pedido, no solicitante e na caixa de teste, ou chegou separada (R-10)? A conversa "Reunião E" subiu na caixa de teste?
- **Resultado (06/12/2026): passou.** O Gmail abriu na caixa de teste, com Para = solicitante de teste, Assunto = "Re: Reunião E" e o corpo digitado. A resposta chegou ao solicitante como e-mail **separado**, fora da conversa do pedido (sem contador de conversa): R-10 confirmado. Depois de "Buscar solicitação", a tela continuou com "Reunião E" (R-13).

### T-14 · Sem a conta que responde · R-11
- **Passos:**
  1. No `config.js`, deixar `contaResposta: ''` e salvar.
  2. Recarregar a Solicitação, abrir a resposta, escrever "Teste de conta" e clicar em "Enviar resposta".
  3. Ver qual conta abriu. **Não enviar**: fechar a aba e descartar o rascunho.
  4. Voltar `contaResposta` para a caixa de teste e salvar.
- **Resultado esperado:** só registrar qual conta abriu (a padrão do navegador).
- **Resultado (06/12/2026): R-11 confirmado.** Nada foi enviado.
  1. `contaResposta` vazio: o Gmail abriu na conta padrão do perfil do navegador (`/mail/u/0`, a conta pessoal), com Para, Assunto "Re: Reunião E" e corpo preenchidos, e salvou um rascunho sozinho.
  2. `contaResposta` preenchido e a caixa de teste com login no mesmo perfil do navegador: abriu na caixa de teste.
  3. `contaResposta` preenchido, mas a caixa de teste **sem** login no perfil em uso: o Gmail ignorou a conta pedida sem avisar e abriu na conta com login (a pessoal), sem pedir login nem perfil.

### T-15 · Acentos, símbolos e linhas · RF-10, RN-08, I-04.2
- **Passos:**
  1. No `config.js`, deixar `leitorUrl: ''` (modo exemplo) e salvar. Recarregar a Solicitação.
  2. Abrir a resposta e escrever, em três linhas: "Olá! Reunião às 14h & café?" / "100% ok #1 + \"aspas\"" / "Última linha.".
  3. Clicar em "Enviar resposta".
  4. Na nova aba, conferir Para (`solicitante@example.com`), Assunto ("Re: Pedido de reunião de alinhamento — material de divulgação") e o corpo. **Não enviar**: descartar o rascunho.
  5. Devolver o `leitorUrl` e salvar.
- **Resultado esperado:** acentos, símbolos, aspas, travessão e as três linhas iguais ao digitado.
- **Resultado (06/12/2026): passou.** Modo exemplo, perfil com login na caixa de teste. Texto usado, em duas linhas: `Olá! Ação às 10h — custo R$ 50,00 & 20% off? #1 "aspas" 'simples' + = / ? çãõêü` / `Linha 2: fim.`. No Gmail: Para = `solicitante@example.com`; Assunto = "Re: Pedido de reunião de alinhamento — material de divulgação", com acentos e travessão íntegros; corpo igual ao digitado, com a quebra de linha. Não foi enviado.

### T-16 · Resposta longa · R-12, I-04.4
- **Passos:**
  1. No modo exemplo (como no T-15), abrir a resposta e colar um texto de cerca de 5.000 caracteres (ex.: o mesmo parágrafo repetido, com um número no fim de cada um).
  2. Clicar em "Enviar resposta".
  3. Na nova aba, ver se o texto chegou inteiro (o último número aparece?). **Não enviar**.
- **Resultado esperado:** só registrar até onde o texto chegou. Se cortar, repetir com 2.000 caracteres e anotar.
- **Resultado (06/12/2026): medido.** Modo exemplo, perfil com login na caixa de teste, texto com acentos terminando em "FIM DO TESTE". Não foi enviado.

  | Texto | Endereço codificado | Resultado no Gmail |
  |---|---|---|
  | 2.500 caracteres | — | abriu, corpo inteiro |
  | 3.750 caracteres | ~7.237 caracteres | abriu, corpo inteiro |
  | 4.375 caracteres | ~8.412 caracteres | "Bad Request Error 400" |
  | ~5.000 caracteres | — | "Bad Request Error 400" |

  O limite é do **endereço**, não do texto: entre ~7.200 e ~8.400 caracteres (compatível com 8 KB). Cada letra acentuada ocupa ~6 caracteres no endereço. O Gmail não corta: acima do limite, não abre. O Google não publica esse limite; um relato público citava ~4.096 e não bateu com o medido. [U] 06/12/2026: limite aceito; sem regra nem aviso no código agora.

### T-17 · Nova aba bloqueada · E06
- **Passos:**
  1. Nas configurações do navegador, bloquear janelas pop-up em todos os sites.
  2. Abrir a resposta, escrever "Teste de bloqueio" e clicar em "Enviar resposta".
  3. Desbloquear as janelas pop-up.
- **Resultado esperado:** aparece "Não foi possível abrir o e-mail. Permita novas abas neste navegador e tente de novo." e o texto continua na caixa. Se o navegador abrir a aba mesmo assim, só registrar.
- **Resultado (06/12/2026): registrado; o E06 não disparou.** Modo exemplo, Chrome no perfil da caixa de teste, "Não permitir pop-ups" marcado. Ao clicar em "Enviar resposta", o Gmail abriu normalmente. O Chrome libera a aba aberta por clique do usuário mesmo com pop-ups bloqueados. O E06 fica como proteção para navegadores ou configurações que bloqueiem essa aba.

### T-18 · Regressão da versão 2 · RF-01 a RF-04, RF-08, RF-09, RN-06
- **Passos:**
  1. Repetir o T-01, o T-03, o T-04 e o T-06 (tabela do começo).
  2. No T-03: com a resposta aberta e um texto escrito, clicar em "Buscar solicitação".
  3. No T-04 e no T-06: conferir a seção de resposta.
- **Resultado esperado:** os mesmos resultados da versão 1. No passo 2, a resposta fecha e o texto some. No passo 3, quando a tela mostra "Nenhuma solicitação encontrada." ou o aviso do E03, o botão "Responder solicitação" não aparece.
- **Resultado (06/12/2026): passou.** Leitor real, `leitorUrl` de volta.
  1. `PALAVRAS_CHAVE` = `reunião;alinhamento`: a tela mostrou "Reunião E" (T-01 e T-03).
  2. `PALAVRAS_CHAVE` = `palavrainexistente`: "Nenhuma solicitação encontrada.", sem o botão "Responder solicitação" (caso de tela vazia do T-04).
  3. `PALAVRAS_CHAVE` = `;`: aviso do E03, sem o botão "Responder solicitação" (T-06).
  - Ocorrência: numa troca de valor, o valor foi escrito no campo Propriedade (o nome), e a propriedade `PALAVRAS_CHAVE` deixou de existir. A tela mostrou o E03: confirma que **propriedade ausente = lista vazia = E03** (RN-06). O valor foi refeito em seguida.
  - Passo 2 do plano (buscar com a resposta aberta e um texto escrito): não informado nesta rodada.
  - **Passo 2 (09/12/2026): passou**, dentro do T-21 (passo 4): buscar com a resposta aberta e texto escrito fecha a seção e apaga o texto. Na retomada, com o leitor v6, uma busca mostrou o E01 ("A busca não obteve resposta.") uma vez; a busca seguinte funcionou.

### T-19 · Ponta a ponta: a espinha dorsal · RF-01 a RF-04, RF-10, RN-08
- **Objetivo:** provar o caminho inteiro, de verdade: a solicitação chega, é lida, é respondida e a resposta chega ao solicitante (entrada → processamento → saída). [U] 06/12/2026: é a prova principal do alpha e o último teste da versão 2.
- **Papéis:** conta pessoal = solicitante; caixa de teste = caixa de solicitações e conta de quem atende.
- **Antes:** `leitorUrl` com o link do leitor (sair do modo exemplo); `contaResposta` = caixa de teste; o navegador em que a tela abre com login na caixa de teste (T-14); `PALAVRAS_CHAVE` = `reunião;alinhamento`.
- **E-mail de teste:** F · assunto "Reunião F · ponta a ponta" · corpo "Olá, equipe. Pedido de teste F, ponta a ponta." · enviado pela conta pessoal para a caixa de teste.
- **Passos:**
  1. Na conta pessoal, enviar o e-mail F para a caixa de teste.
  2. Abrir a capa (`entrada.html`) e clicar no atalho Solicitação.
  3. Clicar em "Buscar solicitação" até aparecer "Reunião F · ponta a ponta", com a conta pessoal como remetente.
  4. Clicar em "Responder solicitação" e escrever "Recebido. Resposta de teste F, ponta a ponta."
  5. Clicar em "Enviar resposta".
  6. Na nova aba, conferir: conta = caixa de teste; Para = conta pessoal; Assunto = "Re: Reunião F · ponta a ponta"; corpo = o texto.
  7. Enviar pelo Gmail.
  8. Na conta pessoal, abrir a caixa de entrada.
- **Resultado esperado:** a conta pessoal recebe a resposta, **de** caixa de teste, com Assunto "Re: Reunião F · ponta a ponta" e o corpo igual ao digitado.
- **Resultado parcial (06/12/2026):** passos 1 a 7 passaram: o e-mail F chegou à caixa de teste, a tela mostrou, o Gmail abriu preenchido na caixa de teste e a resposta foi enviada. Ao enviar, a aba do Gmail fechou sozinha e voltou para a tela do Órbita. A confirmação na tela passou despercebida (letra pequena, acima dos botões): ganhou destaque abaixo dos botões [U]. Passo 8: ver resultado abaixo.
- **Registrar:** a resposta chegou na mesma conversa do pedido F ou separada (R-10)? Quanto tempo levou para chegar? Depois de "Buscar solicitação", a tela continua com "Reunião F · ponta a ponta" (R-13)?
- **Resultado (06/12/2026): passou. Espinha dorsal comprovada de ponta a ponta.** A resposta "Re: Reunião F · ponta a ponta" chegou à conta pessoal. Conversa, tempo de chegada e R-13: não registrados nesta rodada.

### T-20 · Novo aviso do E03 · E03, RN-06
- **Objetivo:** provar o texto novo do E03 na tela (aprovado em 06/12/2026).
- **Passos:**
  1. No Apps Script, em Propriedades do script, trocar **só o campo Valor** de `PALAVRAS_CHAVE` para `;` e salvar.
  2. Na Solicitação, clicar em "Buscar solicitação".
  3. Voltar **só o campo Valor** para `reunião;alinhamento` e salvar.
- **Resultado esperado:** aviso em duas linhas: principal "Nenhuma solicitação identificada: o sistema ainda não tem critérios para reconhecer e-mails de solicitação." e, embaixo, menor e mais clara, "A busca ainda não tem palavras-chave. Peça ao responsável pelo sistema para cadastrar pelo menos uma.". Sem o botão "Responder solicitação".
- **Resultado (08/12/2026): passou.** Leitor real. Com `PALAVRAS_CHAVE` = `;`, a tela mostrou as duas linhas com o texto exato do resultado esperado. Valor devolvido para `reunião;alinhamento`.
  - Ocorrência (de preenchimento, não do sistema): na volta, o valor foi escrito no campo Propriedade (o nome), como no T-18. Corrigido em seguida. Nos passos a passo, dizer sempre: campo Propriedade = nome, campo Valor = valor.
  - Ocorrência (ambiente de teste): logo depois, a tela mostrou "Não foi possível ler os e-mails agora. Não consegui abrir o endereço do leitor.". Causa: o Gmail da conta de teste atingiu o limite diário de chamadas ("Serviço chamado muitas vezes no mesmo dia: gmail"); o leitor falha e devolve página de erro em vez de dado. O acionador de tempo do encerramento (a cada 1 min nos testes da v4 e v5) consumiu a cota. O acionador foi removido em 08/12/2026 [U]: o encerramento passa a ser rodado à mão no editor. No ambiente real, a cota é outra (a definir).

### T-21 · Marcar como respondida · RF-11, RN-09 (inclui o passo 2 do T-18)
- **Motivo:** provar que "Marcar como respondida" dá só um retorno na tela, sem gravar nada e sem impedir responder de novo.
- **Antes:** leitor real, solicitação "Reunião L · regressão" aberta (não encerrada). Não recarregar a tela durante o teste.

| Passo | Ação | Esperado |
|---|---|---|
| 1 | "Responder solicitação" → escrever "TESTE T-21 · abre o e-mail sem enviar · Espera: botão Marcar como respondida na tela" → "Responder via e-mail". Na aba do Gmail, descartar o rascunho e fechar a aba. | A seção continua aberta com "Sua resposta abriu numa nova aba do e-mail. Confira e clique em Enviar por lá." e o botão "Marcar como respondida". |
| 2 | Clicar em "Marcar como respondida". | "Solicitação marcada como respondida." no lugar do aviso anterior. |
| 3 | Clicar de novo em "Responder via e-mail"; descartar e fechar a aba. | O Gmail abre de novo; volta "Sua resposta abriu numa nova aba do e-mail…". |
| 4 | Com o texto ainda escrito, clicar uma vez em "Buscar solicitação" (passo 2 do T-18). | A seção fecha, o texto e a marcação somem e volta o botão "Responder solicitação" (nada foi gravado). |

- **Resultado (09/12/2026): passou.** Leitor real (v6), "Reunião L · regressão".
  1. A seção ficou aberta com o aviso azul e o botão "Marcar como respondida".
  2. Apareceu "Solicitação marcada como respondida."; nenhum e-mail saiu.
  3. O Gmail abriu de novo; voltou o aviso azul e o botão continuou.
  4. "Buscar solicitação" fechou a seção e apagou o texto; a faixa "Aguardando a confirmação do solicitante." continuou (fecha o passo 2 do T-18).
  - Achado (ambiente de teste): descartar pela tela não basta; 3 rascunhos de teste ficaram em Rascunhos do Gmail da caixa de teste. Apagar à mão depois dos testes.
- Ocorrência (09/12/2026, 1ª tentativa do passo 1): ao voltar à tela, a seção estava fechada, sem o aviso e sem o botão. A tela tinha sido recarregada ou buscada de novo depois de abrir o Gmail: qualquer recarga fecha a seção e perde o texto (nada é guardado, como previsto na v2).

## Testes da versão 3 (executados em 06/12/2026)
Antes de todos:
- O `Codigo.gs` da versão 3 publicado em Gerenciar implantações → ✏ → Nova versão, com Descrição "v3 · confirmação de entrega (Sim/Não)" (mesmo link).
- `contaResposta` = caixa de teste; `PALAVRAS_CHAVE` = `reunião;alinhamento`.
- Solicitante de teste: outra conta Gmail pessoal, numa janela própria do navegador.
- Antes, o código foi rodado fora do Google com o Gmail simulado (confirmação excluída, mais recente vale, outro remetente ignorado) e a tela foi conferida nos três estados. Isso não conta como prova: só o teste abaixo.

### T-22 · Confirmação Sim, ponta a ponta · RF-12, RF-13, RF-14, RN-10, RN-11, RN-12
- **Passos e resultados:**
  1. Colar o `Codigo.gs` novo no editor e salvar. **Passou** (sem erro).
  2. Publicar nova versão. **Passou**.
  3. Na Solicitação, "Buscar solicitação". **Passou**: "Reunião F · ponta a ponta" com a faixa "aguardando". O primeiro texto e lugar (dentro do cartão, com reticências) foram trocados pelos atuais [U]; depois, ajuste visual pelo mockup do dono do projeto (voltar redondo, faixa sem borda, ícone, botões de 20 px).
  4. Responder pela tela com "Teste v3: demanda entregue." e "Responder via e-mail". **Passou**: corpo com "---", "Sua demanda foi entregue?", "Sim: https://…" e "Não: https://…".
  5. Enviar. **Passou**: chegou à conta pessoal com os links clicáveis (longos, R-14).
  6. Na conta pessoal, clicar em "Sim" e enviar. **Passou**: Para = caixa de teste; Assunto "Confirmação de entrega: Sim · Ref. 1a2493067081b7f3 · Reunião F · ponta a ponta"; corpo "Sim, a minha demanda foi entregue." + "Envie este e-mail sem mudar o assunto" (sem ponto). Enviado da conta pessoal; a aba fechou; chegou à caixa de teste.
  7. Na Solicitação, "Buscar solicitação". **Falhou na 1ª vez, passou depois da correção.**
     - 1ª vez: o cartão continuou "Reunião F · ponta a ponta" (RN-10 ok), mas a faixa ficou "aguardando". A resposta crua do leitor trazia `"entrega":null`.
     - Diagnóstico no editor (função temporária, já removida): a busca sem acento devolvia 0 conversas, e o remetente vinha escapado (observações 8 e 9).
     - Correção no `Codigo.gs`: busca com e sem acento (em `lerConfirmacoes_` e no `-subject` de `montarBusca_`), `desescapar_` e `enderecoDe_` mais robusto, e a função `testarConfirmacoes` (mostra o que foi lido). Rodada no editor: "Confirmações lidas: 1", resposta `sim`, código certo. Publicada nova versão.
     - 2ª vez: **passou**. "Entrega validada pelo solicitante." / "Validada em 6 de dez. de 2026, 04:39." (hora de Brasília do envio).
- **Resultado (06/12/2026): passou**, depois da correção.
- **Ajuste visual anotado:** com a janela estreita, o botão redondo de voltar fica em cima do logo.

### T-23 · Confirmação Não · RF-14, RN-11
- **Passos:** na mesma resposta, clicar em "Não", enviar e buscar.
- **Resultado esperado:** "O solicitante contestou a entrega." (vale a mais recente, RN-11).
- **Resultado (06/12/2026): passou.** "O solicitante contestou a entrega." / "Contestada em 6 de dez. de 2026, 16:35.": o Não, mais recente, tomou o lugar do Sim.
- **Ocorrência:** a conta pessoal mostrou o aviso de armazenamento quase cheio ("em breve não será possível enviar"). Se encher, os testes de envio param.

### T-24 · Casos de recusa · RN-11, R-15
- **Passos:** (a) da conta pessoal, "Confirmação de entrega: Sim · Reunião F · ponta a ponta" (sem o "Ref."); (b) da caixa de teste para ela mesma, o assunto Sim completo e certo, com o código.
- **Resultado esperado:** nenhuma das duas muda a faixa, e nenhuma aparece como solicitação.
- **Resultado (06/12/2026): passou.** Depois de cada envio e de "Buscar solicitação", a faixa continuou "contestou… 16:35" e o cartão continuou "Reunião F · ponta a ponta".
