# PAINEL — Órbita Beta

Primeira leitura de qualquer chat novo. O sistema antigo está fora (arquivado em Desktop/PROTÓTIPO-NOVO; não ler nem gravar sem ordem dele).

## 📍 Onde estamos (05/12/2026)
- Sistema mínimo, para provar que a lógica funciona (MVP): **1 tela** (Solicitação, que mostra o e-mail recebido), aberta a partir de uma capa (Entrada), e um **leitor** em Google Apps Script que lê a caixa de entrada e só devolve e-mails com palavra-chave. Só lê e mostra. A tela tem o botão **"Buscar solicitação"**, que lê a caixa de novo sem recarregar (RF-08).
- Repositório: `viniciusassunes/orbita-beta` no GitHub (público). O que fica fora do Git: ver `prototipo/04-como-rodar.md`, passo 0.
- Estrutura de pastas: ver `arquitetura/01-identificacao-e-visao-geral.md`.
- **Documentação** só em normas ISO: `requisitos/` (ISO/IEC/IEEE 29148), `design/` (ISO 9241-210) e `arquitetura/` (ISO/IEC/IEEE 42010). Acessibilidade: ISO/IEC 40500 nível AA como piso e equidade como meta (ADR-12). Glossário em `glossario.md`.
- **Duas camadas (ADR-14):** documentação **neutra** (as três pastas ISO, aplicável em qualquer lugar, sem citar ferramenta) e documentação **de teste** em `prototipo/` (como o protótipo foi feito e testado, com as ferramentas; inclui o passo a passo em `prototipo/04-como-rodar.md`). Em produção, viram uma só. O material anterior está só em `ARQUIVO-TEMPORARIO.md`: consultar apenas se necessário.

## ▶️ Próxima ação
1. Testar a versão 0 (pronto só conta pelo critério de pronto: `requisitos/07-verificacao-e-evidencias.md`, ADR-11).
   - ✅ Tela com o leitor real comprovada em 05/12/2026: a Solicitação mostrou o e-mail de teste mais recente (RF-04).
   - ✅ Teste de leitura comprovado em 05/12/2026: apagado o e-mail no Gmail, "Buscar solicitação" tirou ele da tela (RF-08).
   - ✅ Teste do filtro comprovado em 05/12/2026: o e-mail sem palavra-chave não apareceu (RF-02).

## 📋 Backlog (aprovado, ainda não aplicado)
1. **Catálogo de erros** nos requisitos: primeiro só na documentação; no código, depois e com aprovação dele.
   - E01 · leitor não responde em 20 s → "Sem conexão agora. Tente de novo."
   - E02 · link do leitor vazio → aviso "modo exemplo" na tela.
   - E03 · lista de palavras-chave vazia → o leitor recusa e devolve erro.
   - E04 · resposta inválida do leitor → "Erro ao ler os e-mails."
2. **Palavras-chave como configuração:** tirar `PALAVRAS_CHAVE` do `Codigo.gs` (ADR-10). Exige reimplantar o leitor.
3. **Leitor no celular (R-05):** testar a Solicitação num celular de verdade e clicar em "Buscar solicitação".

## 🔒 Decisões dele (vigentes)
- Ver `arquitetura/08-decisoes-e-justificativas.md`.

## ⚠️ Riscos
- Ver `arquitetura/09-questoes-em-aberto-e-riscos.md`. Aberto: R-05, leitor sem resposta no celular, no backlog.