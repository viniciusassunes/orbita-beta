# PAINEL — Órbita Beta

Primeira leitura de qualquer chat novo. O sistema antigo está fora (arquivado em Desktop/PROTÓTIPO-NOVO; não ler nem gravar sem ordem dele).

## 📍 Onde estamos (04/12/2026)
- Sistema mínimo, para provar que a lógica funciona (MVP): **1 tela** (Solicitação, que mostra o e-mail recebido), aberta a partir de uma capa (Entrada), e um **leitor** em Google Apps Script que lê a caixa de entrada e só devolve e-mails com palavra-chave. Só lê e mostra.
- Estrutura de pastas: ver `arquitetura/01-identificacao-e-visao-geral.md`.
- **Documentação** em três normas: `requisitos/` (ISO/IEC/IEEE 29148), `design/` (ISO 9241-210 + Atomic Design) e `arquitetura/` (ISO/IEC/IEEE 42010). Glossário em `glossario.md` e passo a passo em `COMO-RODAR.md`. O material anterior está só em `ARQUIVO-TEMPORARIO.md`: consultar apenas se necessário.

## ▶️ Próxima ação
1. Ele coloca o leitor novo no ar (ver `COMO-RODAR.md`) e confere que a Entrada leva ao e-mail de teste.
2. Gerar no Gemini o diagrama de `arquitetura/06-visao-fluxo.md`.

## 🔒 Decisões dele (vigentes)
- Ver `arquitetura/08-decisoes-e-justificativas.md`.

## ⚠️ Riscos
- Ver `arquitetura/09-questoes-em-aberto-e-riscos.md`.