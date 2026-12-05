# PAINEL — Órbita Beta

Primeira leitura de qualquer chat novo. O sistema antigo está fora (arquivado em Desktop/PROTÓTIPO-NOVO; não ler nem gravar sem ordem dele).

## 📍 Onde estamos (05/12/2026)
- Sistema mínimo, para provar que a lógica funciona (MVP): **1 tela** (Solicitação, que mostra o e-mail recebido), aberta a partir de uma capa (Entrada), e um **leitor** em Google Apps Script que lê a caixa de entrada e só devolve e-mails com palavra-chave. Só lê e mostra. A tela tem o botão **"Buscar solicitação"**, que lê a caixa de novo sem recarregar (RF-08).
- Repositório: `viniciusassunes/orbita-beta` no GitHub (público). O que fica fora do Git: ver `COMO-RODAR.md`, passo 0.
- Estrutura de pastas: ver `arquitetura/01-identificacao-e-visao-geral.md`.
- **Documentação** só em normas ISO: `requisitos/` (ISO/IEC/IEEE 29148), `design/` (ISO 9241-210) e `arquitetura/` (ISO/IEC/IEEE 42010). Acessibilidade: ISO/IEC 40500 nível AA como piso e equidade como meta (ADR-12). Glossário em `glossario.md` e passo a passo em `COMO-RODAR.md`. O material anterior está só em `ARQUIVO-TEMPORARIO.md`: consultar apenas se necessário.

## ▶️ Próxima ação
1. Testar a versão 0 (pronto só conta pelo critério de pronto: `requisitos/07-verificacao-e-evidencias.md`, ADR-11).
   - ✅ Tela com o leitor real comprovada em 05/12/2026: a Solicitação mostrou o e-mail de teste mais recente (RF-04).
   - ✅ Teste de leitura comprovado em 05/12/2026: apagado o e-mail no Gmail, "Buscar solicitação" tirou ele da tela (RF-08).
   - ⏳ Pendente: teste do filtro com um e-mail sem palavra-chave, que não pode aparecer (RF-02).
   - ⏳ Pendente: abrir a Solicitação no celular de verdade e clicar em "Buscar solicitação" (R-05).
   - ⏳ Pendente: figuras novas para o fluxo de telas (Figura 5) e atualizar as Figuras 3 e 4 com o RF-08.

## 📋 Backlog (aprovado, ainda não aplicado)
1. **Catálogo de erros** nos requisitos: primeiro só na documentação; no código, depois e com aprovação dele.
   - E01 · leitor não responde em 20 s → "Sem conexão agora. Tente de novo."
   - E02 · link do leitor vazio → aviso "modo exemplo" na tela.
   - E03 · lista de palavras-chave vazia → o leitor recusa e devolve erro.
   - E04 · resposta inválida do leitor → "Erro ao ler os e-mails."
2. **Palavras-chave como configuração:** tirar `PALAVRAS_CHAVE` do `Codigo.gs` (ADR-10). Exige reimplantar o leitor.

## 🔒 Decisões dele (vigentes)
- Ver `arquitetura/08-decisoes-e-justificativas.md`.

## ⚠️ Riscos
- Ver `arquitetura/09-questoes-em-aberto-e-riscos.md`. Aberto: R-05, leitor sem resposta no celular, a confirmar no celular real.