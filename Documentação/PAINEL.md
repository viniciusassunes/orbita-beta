# PAINEL — Órbita Beta

Primeira leitura de qualquer chat novo. O sistema antigo está fora (arquivado em Desktop/PROTÓTIPO-NOVO; não ler nem gravar sem ordem do dono do projeto).

## 📍 Onde estamos (05/12/2026)
- Sistema mínimo, para provar que a lógica funciona (MVP): **1 tela** (Solicitação, que mostra o e-mail recebido), aberta a partir de uma capa (Entrada), e um **leitor** em Google Apps Script que lê a caixa de entrada e só devolve e-mails com palavra-chave. Só lê e mostra. A tela tem o botão **"Buscar solicitação"**, que lê a caixa de novo sem recarregar (RF-08).
- Repositório: `viniciusassunes/orbita-beta` no GitHub (público). O que fica fora do Git: ver `prototipo/04-como-rodar.md`, passo 0.
- Mapa da documentação: ver `arquitetura/01-identificacao-e-visao-geral.md`. Pastas e arquivos do protótipo: `prototipo/02-implementacao-tecnica.md`.
- **Documentação** só em normas ISO, uma pasta por frente: `requisitos/` (ISO/IEC/IEEE 29148 + ISO/IEC 25010), `design/` (ISO 9241-210), `arquitetura/` (ISO/IEC/IEEE 42010), `operacao/` (ISO/IEC 20000-1) e `usuario/` (ISO/IEC/IEEE 26514) (ADR-15). Acessibilidade: ISO/IEC 40500 nível AA como piso e equidade como meta (ADR-12). Glossário em `glossario.md`.
- **Duas camadas (ADR-14):** documentação **neutra** (as pastas ISO, aplicável em qualquer lugar, sem citar ferramenta) e documentação **de teste** em `prototipo/` (como o protótipo foi feito e testado, com as ferramentas; inclui o passo a passo em `prototipo/04-como-rodar.md`). Em produção, viram uma só. O material anterior está só em `ARQUIVO-TEMPORARIO.md`: consultar apenas se necessário.

## ▶️ Próxima ação
- ✅ **Versão 0 fechada** (05/12/2026, commit 4e84214). Provas em `prototipo/03-testes-realizados.md`.
1. Definir o escopo da versão 1.

## 📋 Backlog (aprovado, ainda não aplicado)
1. **Catálogo de erros:** já documentado em `requisitos/10-catalogo-de-erros.md`; E03 já está no código, faltam E01, E02 e E04, com aprovação do dono do projeto.
2. **Leitor no celular (R-05):** testar a Solicitação num celular de verdade e clicar em "Buscar solicitação".

## 🔒 Decisões do dono do projeto (vigentes)
- Ver `arquitetura/08-decisoes-e-justificativas.md`.

## ⚠️ Riscos
- Ver `arquitetura/09-questoes-em-aberto-e-riscos.md`. Aberto: R-05, leitor sem resposta no celular, no backlog.