# 05 · Visão de componentes

> **Para que serve:** descrever cada peça do sistema e suas funções.
> **Quem lê:** devs.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · ponto de vista Componentes

![Figura 3 — Diagrama de componentes](img/visao-componentes.svg)

**Figura 3 — Diagrama de componentes.**
Fonte: gerado no Gemini, 05/12/2026.
Pendente: a figura não mostra `buscarSolicitacao` (RF-08).

## Leitor · `apps-script/Codigo.gs`
- `doGet`: entrada do app da web. Devolve JSON, ou JSONP quando recebe `?callback=nome`.
- `testar`: mostra o resultado no registro de execução do editor.
- `lerCaixa_`: busca até 20 conversas da caixa de entrada, pega a primeira mensagem de cada uma e corta o corpo em 6000 caracteres.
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
