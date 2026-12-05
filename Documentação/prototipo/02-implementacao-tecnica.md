# 02 · Implementação técnica do protótipo

> **Para que serve:** descrever os arquivos, as funções e o caminho técnico do protótipo.
> **Quem lê:** devs.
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
  prototipo/    (documentação de teste, ADR-14)
```

## Leitor · `apps-script/Codigo.gs` (Google Apps Script)
- `doGet`: entrada do app da web. Devolve JSON, ou JSONP quando recebe `?callback=nome`.
- `testar`: mostra o resultado no registro de execução do editor.
- `lerCaixa_`: busca até 20 conversas em `in:inbox` (GmailApp), pega a primeira mensagem de cada uma e corta o corpo em 6000 caracteres.
- `tem_palavra_` / `normalizar_`: comparam assunto e corpo com `PALAVRAS_CHAVE` sem diferenciar maiúsculas e acentos.
- Saída: `{ gerado_em, itens: [{ assunto, de_nome, de_email, para, data, corpo }] }`.

## Capa Entrada · `entrada.html`
Logo (SVG) e frase lado a lado, e um atalho para a Solicitação com ícone de envelope. Não tem script.

## Tela Solicitação · `solicitacao.html` + `assets/js/app.js`
- `solicitacao.html`: logo do topo e seta de voltar (links para a capa), botão "Buscar solicitação" e a área do e-mail (`#conteudo`, `aria-live`).
- `carregarEmails`: chama o leitor por JSONP com limite de 20 s. Sem endereço configurado, usa um exemplo fictício.
- `mostrarSolicitacao`: monta o cartão do e-mail mais recente. O texto do e-mail entra sempre como texto, nunca como HTML.
- `mostrarVazio` / `mostrarErro`: mensagem quando não há e-mail ou quando o leitor falha.
- `buscarSolicitacao`: faz a primeira carga e responde ao botão "Buscar solicitação". Desativa o botão, chama `carregarEmails` e redesenha a área do e-mail (`aria-live`), sem recarregar a página (RF-08).

## Configuração · `assets/js/config.js`
Só guarda `ORBITA_CONFIG.leitorUrl`, o endereço do leitor. Vazio = dados de exemplo. Fica fora do Git; o modelo versionado é `config.exemplo.js`.

## Estilo · `assets/css/estilo.css`
Arquivo único, com as seções base, componentes e telas. Tokens e componentes visuais: ver `../design/05-design-system.md`.

## Caminho técnico do e-mail
1. O solicitante envia um e-mail para a caixa Gmail de teste.
2. O usuário abre `entrada.html` e clica no atalho Solicitação.
3. `solicitacao.html` carrega `config.js` e `app.js`; `buscarSolicitacao` faz a primeira busca.
4. `app.js` lê `leitorUrl`:
   - vazio → usa o exemplo fictício e vai para o passo 8;
   - preenchido → injeta um `<script>` com `?callback=orbita_cb_<hora>`.
5. O leitor (`doGet`) busca até 20 conversas em `in:inbox`.
6. Para cada conversa, pega a primeira mensagem. Se o assunto e o corpo não tiverem palavra-chave, ela é descartada e não sai do Google.
7. O leitor devolve `callback({ gerado_em, itens })`.
8. A tela mostra o primeiro item (o mais recente): assunto, remetente, data, destinatário e corpo.
9. Sem itens → "Nenhum e-mail recebido." Sem resposta em 20 s ou com erro → aviso de erro.
10. O usuário clica em "Buscar solicitação": `buscarSolicitacao` desativa o botão ("Buscando…"), repete os passos 4 a 9 sem recarregar a página e troca o conteúdo inteiro da área do e-mail (RF-08).
11. O logo e a seta de voltar levam de volta a `entrada.html` (RF-05).

## Pendências técnicas do protótipo
- `Codigo.gs` ainda usa `var` (ADR-06).
- Com `PALAVRAS_CHAVE` vazia, o leitor devolve a caixa inteira (R-02).
