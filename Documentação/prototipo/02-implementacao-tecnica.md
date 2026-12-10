# 02 · Implementação técnica do protótipo

> **Para que serve:** descrever os arquivos, as funções e o caminho técnico do protótipo.
> **Quem lê:** desenvolvimento.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · visão de implementação

Peças e regras neutras: ver `../arquitetura/`. Correspondência peça a peça: ver `01-correspondencia.md`.

## Repositório
GitHub: `viniciusassunes/orbita-beta` (público), ramo `main`. Itens com * ficam fora do Git (`.gitignore`); ver `04-como-rodar.md`, passo 0.

## Estrutura de pastas
```
.gitignore
Protótipo/
  entrada.html
  solicitacao.html
  apps-script/Codigo.gs
  assets/css/estilo.css
  assets/js/app.js
  assets/js/config.exemplo.js
  assets/js/config.js *
  assets/fonts/monument-extended-light.ttf *
Documentação/
  PAINEL.md
  ARQUIVO-TEMPORARIO.md *
  glossario.md
  requisitos/   (ISO/IEC/IEEE 29148) + img/
  design/       (ISO 9241-210) + img/
  arquitetura/  (ISO/IEC/IEEE 42010) + img/
  operacao/     (ISO/IEC 20000-1)
  usuario/      (ISO/IEC/IEEE 26514)
  prototipo/    (documentação de teste, ADR-14) + img/
```

## Figuras do protótipo
![Figura P1 — Contexto do protótipo](img/visao-contexto.svg)

**Figura P1 — Contexto do protótipo.** Fonte: gerado no Gemini, 06/12/2026 (versão 2).

![Figura P2 — Componentes do protótipo](img/visao-componentes.svg)

**Figura P2 — Componentes do protótipo.** Fonte: gerado no Gemini, 06/12/2026 (versão 3).

![Figura P3 — Fluxo da solicitação no protótipo, do Gmail até a confirmação de entrega](img/visao-fluxo.svg)

**Figura P3 — Fluxo da solicitação no protótipo, do Gmail até a confirmação de entrega.** Fonte: gerado no Gemini, 06/12/2026 (versão 3).

![Figura P4 — Ambientes do protótipo](img/visao-ambientes.svg)

**Figura P4 — Ambientes do protótipo.** Mesmo código nos três ambientes; só a configuração muda (`config.js` na tela e `PALAVRAS_CHAVE` no leitor). Fonte: gerado no Gemini, 06/12/2026 (versão 2).

## Leitor · `apps-script/Codigo.gs` (Google Apps Script)
- `doGet`: entrada do app da web. Devolve JSON, ou JSONP quando recebe `?callback=nome`.
- `testar`: mostra o resultado no registro de execução do editor. `testarConfirmacoes`: mostra cada confirmação lida (remetente cru, endereço extraído, resposta e código).
- `montarBusca_`: monta a busca do Gmail só com as palavras-chave, cada uma como foi cadastrada (em minúsculas) e sem acento. Ex.: `in:inbox ("reunião" OR "reuniao" OR "alinhamento")`.
- `lerCaixa_`: busca até 20 conversas com essa busca (GmailApp), pega a primeira mensagem de cada uma, corta o corpo em 6000 caracteres, confirma a palavra-chave e ordena os itens por `data`, da mais nova para a mais antiga (RN-04).
- `lerPalavrasChave_`: lê a propriedade do script `PALAVRAS_CHAVE` (valores separados por `;`) e descarta itens vazios.
- `responder_`: lista vazia ou ausente → recusa a leitura e devolve o erro E03 (RN-06); senão, chama `lerCaixa_`.
- `temPalavra_` / `normalizar_`: confirmação final da RN-01: comparam assunto e corpo com a lista sem diferenciar maiúsculas e acentos. Nome trocado de `tem_palavra_` na versão 1 (ADR-06).
- Versão 3 · confirmação de entrega:
  - `PREFIXO_CONFIRMACAO` = `'Confirmação de entrega:'`; `ehConfirmacao_(assunto)`: o assunto normalizado começa com o prefixo normalizado (RN-10). `montarBusca_` ganhou ` -subject:"confirmação de entrega" -subject:"confirmacao de entrega"` (as duas formas: observação 8 do T-22), e `lerCaixa_` descarta confirmações que escapem da busca.
  - `lerConfirmacoes_`: busca `in:inbox (subject:"confirmação de entrega" OR subject:"confirmacao de entrega")` (até `LIMITE_CONFIRMACOES` = 50 conversas), lê **todas** as mensagens (o Gmail junta confirmações de mesmo assunto numa conversa) e extrai, do assunto normalizado, `sim|nao` e o código com `/^confirmacao de entrega:\s*(sim|nao)\b.*?\bref\.?\s*([0-9a-z]+)/`. Assunto fora do formato é ignorado.
  - `desescapar_`: troca `&lt;` `&gt;` `&quot;` `&#39;` `&amp;` pelos sinais (o Gmail às vezes devolve o remetente assim). `enderecoDe_`: desfaz isso e tira o endereço puro, em minúsculas, de "Nome <endereço>" (ou o primeiro `x@y` do texto). `lerCaixa_` também usa `desescapar_` no remetente e no "Para".
  - `ligarConfirmacao_(item, confirmacoes)`: vale a confirmação de maior data com o mesmo código (`id`) e o mesmo remetente (`de_email`) (RN-11). Grava em `item.entrega` (`'sim'`, `'nao'` ou `null`) e `item.entrega_em`.
- Saída: `{ gerado_em, itens: [{ id, assunto, de_nome, de_email, para, data, corpo, entrega, entrega_em }] }` ou, com erro, `{ gerado_em, erro: 'E03', mensagem }`. `id` = `getId()` da primeira mensagem (versão 3).

## Capa Entrada · `entrada.html`
Logo (SVG) e frase lado a lado, e um atalho para a Solicitação com ícone de envelope. Não tem script.

## Tela Solicitação · `solicitacao.html` + `assets/js/app.js`
- `solicitacao.html`: logo do topo e seta de voltar (links para a capa), botão "Buscar solicitação" e a área do e-mail (`#conteudo`, `aria-live`).
- `carregarEmails`: chama o leitor por JSONP com limite de 20 s. Sem endereço configurado, usa um exemplo fictício.
- `mostrarSolicitacao`: monta o cartão do e-mail mais recente. O texto do e-mail entra sempre como texto, nunca como HTML.
- `mostrarVazio` / `mostrarErro`: mensagem quando não há e-mail ou quando o leitor falha.
- `mostrarAvisoDoLeitor`: se a resposta traz `erro`, mostra o aviso do código em `AVISOS_DO_LEITOR` (E03: linha principal `aviso__principal` + linha pequena `aviso__detalhe`). Código sem texto na tabela → mostra a `mensagem` do leitor. Assim o texto do E03 mudou sem nova versão do leitor; a `mensagem` antiga do `Codigo.gs` fica só como reserva.
- `buscarSolicitacao`: faz a primeira carga e responde ao botão "Buscar solicitação". Desativa o botão, chama `carregarEmails` e redesenha a área do e-mail (`aria-live`), sem recarregar a página (RF-08). Também esvazia `#resposta` (fecha a resposta e descarta o texto).
- Versão 2 · resposta rústica (área `#resposta`, fora do `aria-live` do e-mail, para o leitor de tela não reler o formulário):
  - `mostrarResposta(m)`: só é chamada quando há e-mail. Monta a seção com o botão largo "Responder solicitação" e um `<form>` escondido (`hidden`) com `<label>`, conferência De/Para/Assunto (`montarConferencia`), `<textarea>`, situação (`role="status"`), os botões "Responder via e-mail" (`submit`), "Marcar como enviada" (antes "Marcar como respondida"; escondido até abrir o e-mail) e "Cancelar", e as linhas de informação e de sucesso (`role="status"`). Abrir esconde o botão e põe o foco no `<textarea>`; "Cancelar" limpa, fecha e devolve o foco.
  - Envio (`submit`): `trim()` no texto; vazio → aviso E05, `aria-invalid="true"` e foco (RN-07). Senão, `window.open(endereço, '_blank')`; `null` → aviso E06; senão `aba.opener = null` e mostra a informação "aberta numa nova aba" em `resposta__informacao` (abaixo dos botões, fundo `--cor-aviso`, borda `--cor-azul`, ↗) e o botão "Marcar como enviada" aparece (`hidden = false`). Desde a v6, `travarResposta` aplica a RN-22 (ficha `../operacao/versoes/v6.md`). Esse botão (RF-11) troca a informação pela mensagem de sucesso em `resposta__sucesso` (fundo `--cor-verde`, texto `--cor-verde-texto`, ✓); não grava nada nem desativa nada (RN-09). "Cancelar" esconde o botão de novo. Erros ficam em `resposta__situacao`, junto da caixa. O texto fica na caixa.
  - `montarAssuntoResposta`: "Re: " + assunto, sem repetir se já começar com "re:" (sem diferenciar maiúsculas); vazio → "Re:" (RN-08).
  - `montarEnderecoResposta`: monta `https://mail.google.com/mail/?view=cm&fs=1&to=…&su=…&body=…` com `encodeURIComponent` em cada valor e, se `contaResposta` estiver preenchido, `&authuser=…`.

- Versão 3 · confirmação de entrega:
  - `montarEntrega(m)`: faixa `.entrega` com modificador `--sem`, `--sim` ou `--nao`, inserida **antes** do cartão em `#conteudo`. O ícone vem de `ICONES_ENTREGA` (SVG fixo via `innerHTML`, `fill="currentColor"`); os textos vêm de `SITUACOES_ENTREGA` e entram como texto (`entrega__principal`, `entrega__detalhe`).
  - `montarEnderecoGmail(partes)`: monta o endereço `view=cm` com `encodeURIComponent`; usado pela resposta e pelos links.
  - `montarEnderecoCaixa(m)`: `contaResposta` ou, se vazio, o primeiro endereço do campo `para`.
  - `montarAssuntoConfirmacao(m, 'Sim'|'Não')`, `montarLinkConfirmacao(m, resposta)` e `montarCorpoResposta(m, texto)`: aplicam a RN-12. Sem `id` ou sem endereço da caixa, o corpo sai sem a pergunta.
  - O ícone de responder ganhou `botao__icone--responder` (sobe 2 px).

## Configuração
- `assets/js/config.js` (lado da tela): só guarda `ORBITA_CONFIG.leitorUrl`, o endereço do leitor (vazio = dados de exemplo), e `ORBITA_CONFIG.contaResposta`, o endereço da conta Gmail que responde (vazio = conta padrão do navegador; versão 2). Fica fora do Git; o modelo versionado é `config.exemplo.js`.
- Propriedades do script (lado do leitor): `PALAVRAS_CHAVE`. Ficam no projeto do Apps Script, fora do código e do Git (`01-correspondencia.md`).

## Convenção de código (ADR-06)
Como o protótipo aplica o princípio do ADR-06:
- HTML, CSS e JavaScript puros, sem frameworks nem bibliotecas.
- CSS num `estilo.css` único, com classes BEM (`bloco__elemento--variacao`), cores, fontes e espaços só em variáveis em português no `:root`, e seções base, componentes e telas.
- JS com `const`/`let` e funções curtas em português; `config.js` só configuração e `app.js` só lógica.
- Nomes de arquivo e pasta em minúsculo, sem acento, com hífen.
- As pastas e arquivos antigos ainda não seguem a regra de nomes (decisão [U]: não renomear por enquanto).

## Design system no código
O design (valores e uso) está em `../design/05-design-system.md`. Aqui fica como ele vira código no protótipo, seguindo a convenção acima.

Variáveis no `:root` de `assets/css/estilo.css`:
| Grupo | Variáveis |
|---|---|
| Cores | `--cor-fundo`, `--cor-texto`, `--cor-texto-2`, `--cor-azul`, `--cor-verde`, `--cor-verde-texto`, `--cor-aviso`, `--cor-sombra-escura`, `--cor-sombra-clara` |
| Fontes | `--fonte-base` (fonte do sistema), `--fonte-marca` (fonte comercial em `assets/fonts/`, fora do Git; nome em `01-correspondencia.md`), `--botao-fonte-tamanho` |
| Tamanhos | `--fonte-tamanho-1` a `-6` |
| Frase da capa | `--frase-tamanho`, `--entrelinha-frase`, `--frase-deslocamento` |
| Espaços | `--espaco-1` a `-11` |
| Ícones | `--icone-tamanho`, `--icone-voltar-tamanho` (28 px), `--icone-botao-tamanho` (20 px), `--icone-responder-ajuste` (−2 px), `--icone-entrega-tamanho` (32 px) (versão 3) |
| Voltar | `--voltar-tamanho` (círculo de 56 px, versão 3) |
| Caixa de texto | `--campo-altura-minima` (versão 2) |
| Logo do topo | `--logo-topo-largura` |
| Forma | `--raio`, `--raio-pequeno`, `--sombra-elevada`, `--sombra-pressionada` |

Classes BEM:
| Tipo | Classes |
|---|---|
| Elementos simples | `logo-topo` / `logo-topo__imagem`, `voltar` / `voltar__icone` (círculo, versão 3), `marca`, `logo` / `logo__imagem`, `frase`, `vazio`, `aviso` (`aviso__principal`, `aviso__detalhe`) |
| Componentes | `botao` (`botao__icone`, `botao__icone--responder`, `botao__texto`; estados `:active` e `:disabled`; variações `botao--largo` e `botao--secundario`, versão 2), `barra`, `atalho` (`atalho__cabecalho`, `atalho__icone`, `atalho__titulo`, `atalho__texto`), `cartao` |
| Bloco da tela | `solicitacao` (`__rotulo`, `__titulo`, `__remetente`, `__avatar`, `__meta`, `__corpo`); `resposta` (`__formulario`, `__rotulo`, `__ajuda`, `__campo`, `__situacao`, `__acoes`, `__informacao`, `__sucesso`), versão 2; `entrega` (`__icone`, `__texto`, `__principal`, `__detalhe`; `--sem`, `--sim`, `--nao`), versão 3 |
| Layout | `pagina`, `pagina--capa` |
| Capa e tela | `entrada.html` (capa), `solicitacao.html` (tela) |

## Estilo · `assets/css/estilo.css`
Arquivo único, com as seções base, componentes e telas. Variáveis e classes: seção "Design system no código" acima; design: `../design/05-design-system.md`.

## Caminho técnico do e-mail
1. O solicitante envia um e-mail para a caixa Gmail de teste.
2. O usuário abre `entrada.html` e clica no atalho Solicitação.
3. `solicitacao.html` carrega `config.js` e `app.js`; `buscarSolicitacao` faz a primeira busca.
4. `app.js` lê `leitorUrl`:
   - vazio → usa o exemplo fictício e vai para o passo 8;
   - preenchido → injeta um `<script>` com `?callback=orbita_cb_<hora>`.
5. O leitor (`doGet`) lê a lista de palavras-chave da propriedade do script. Vazia → devolve o erro E03 e vai para o passo 8. Senão, busca até 20 conversas em `in:inbox` que tenham alguma palavra-chave (`montarBusca_`).
6. Para cada conversa, pega a primeira mensagem. Se o assunto e o corpo não tiverem palavra-chave, ela é descartada e não sai do Google.
7. O leitor ordena os itens por `data` (mais nova primeiro) e devolve `callback({ gerado_em, itens })`.
8. Há itens? Sim → a tela mostra o primeiro (o mais recente): assunto, remetente, data, destinatário e corpo. Não → "Nenhuma solicitação encontrada." Sem resposta em 20 s ou com erro → aviso de erro. Erro avisado pelo leitor (E03) → aviso do catálogo em duas linhas, sem prefixo (`mostrarAvisoDoLeitor`).
9. O usuário clica em "Buscar solicitação": `buscarSolicitacao` desativa o botão ("Buscando…"), repete os passos 4 a 8 sem recarregar a página e troca o conteúdo inteiro da área do e-mail (RF-08).
10. O logo e a seta de voltar levam de volta a `entrada.html` (RF-05).
11. Versão 2: com e-mail na tela, `mostrarResposta` põe a seção em `#resposta`. "Responder via e-mail" confere a RN-07 e abre o Gmail em nova aba com `montarEnderecoResposta` (conta de `contaResposta`). O usuário confere e envia pelo Gmail; ao enviar, o Gmail fecha a aba sozinho e volta para a tela.
12. Versão 2: "Marcar como enviada" (antes "Marcar como respondida") troca a informação pela mensagem de sucesso, só na tela (RF-11, RN-09). O leitor (`Codigo.gs`) não muda.

13. Versão 3: a resposta leva no fim a pergunta e os links Sim/Não (`montarCorpoResposta`). O solicitante clica, o Gmail dele abre a confirmação (`view=cm`) e ele envia à caixa de teste. Na busca seguinte, `lerConfirmacoes_` e `ligarConfirmacao_` preenchem `entrega` e `montarEntrega` mostra a faixa.

## Pendências técnicas do protótipo
- `Codigo.gs` ainda usa `var` (ver "Convenção de código").
- `LIMITE`, `CORPO_MAX` e os 20 s do `app.js` estão no código, não na configuração (RNF-15).
- Os erros E01, E02 e E04 ainda não estão no código; o E03 está e foi comprovado (T-06) (`../requisitos/10-catalogo-de-erros.md`).
