# PAINEL — Órbita Beta

Primeira leitura de qualquer chat novo. O sistema antigo está fora (arquivado em Desktop/PROTÓTIPO-NOVO; não ler nem gravar sem ordem do dono do projeto).

## 📍 Onde estamos (06/12/2026)
- Sistema mínimo, para provar que a lógica funciona (MVP): **1 tela** (Solicitação, que mostra o e-mail recebido), aberta a partir de uma capa (Entrada), e um **leitor** em Google Apps Script que lê a caixa de entrada e só devolve e-mails com palavra-chave. Só lê e mostra. A tela tem o botão **"Buscar solicitação"**, que lê a caixa de novo sem recarregar (RF-08).
- **Versão 2 (fechada):** resposta rústica (tratativa). Abaixo do cartão, "Responder solicitação" abre uma caixa de texto; "Responder via e-mail" abre o Gmail da caixa de teste já preenchido, e a pessoa envia por lá; "Marcar como respondida" dá o retorno visual, sem gravar (RF-09 a RF-11, RN-07 a RN-09, ADR-17). O leitor não mudou. **Espinha dorsal comprovada de ponta a ponta (T-19):** chega, é lida, é respondida e a resposta chega ao solicitante.
- **Diário de bordo:** `diario-de-bordo.html`, na raiz, conta a história versão por versão; o estado oficial continua aqui.
- Repositório: `viniciusassunes/orbita-beta` no GitHub (público). O que fica fora do Git: ver `prototipo/04-como-rodar.md`, passo 0.
- Mapa da documentação: ver `arquitetura/01-identificacao-e-visao-geral.md`. Pastas e arquivos do protótipo: `prototipo/02-implementacao-tecnica.md`.
- **Documentação** só em normas ISO, uma pasta por frente: `requisitos/` (ISO/IEC/IEEE 29148 + ISO/IEC 25010), `design/` (ISO 9241-210), `arquitetura/` (ISO/IEC/IEEE 42010), `operacao/` (ISO/IEC 20000-1) e `usuario/` (ISO/IEC/IEEE 26514) (ADR-15). Testes só no computador e só de funcionamento (ADR-16). Acessibilidade: ISO/IEC 40500 nível AA como piso e equidade como meta (ADR-12). Glossário em `glossario.md`.
- **Duas camadas (ADR-14):** documentação **neutra** (a documentação oficial do Órbita, nas pastas ISO: descreve o funcionamento, aplicável em qualquer lugar, sem citar ferramenta; tem marca) e documentação **de teste** em `prototipo/` (como o protótipo foi feito e testado, com as ferramentas; inclui o passo a passo em `prototipo/04-como-rodar.md`). Em produção, viram uma só. O material anterior está só em `ARQUIVO-TEMPORARIO.md`: consultar apenas se necessário.

## ▶️ Próxima ação
- ✅ **Versão 0 fechada** (05/12/2026, commit 4e84214). Provas em `prototipo/03-testes-realizados.md`.
- ✅ **Versão 1 fechada** (05/12/2026, commit 62ecc0b): busca só com palavra-chave (fecha R-06), ordem cronológica pela RN-04 (fecha R-07), `temPalavra_`, aviso de vazio "Nenhuma solicitação encontrada.". T-07, T-08, T-09 e T-10 em `prototipo/03-testes-realizados.md`.
- ✅ **Versão 2 fechada** (06/12/2026): resposta rústica, T-11 a T-19 em `prototipo/03-testes-realizados.md` (10 descobertas do Gmail). Commit no GitHub: "Versão 2 fechada".
1. Planejar a **versão 3**: o remetente confirma o recebimento por e-mail ("Sua demanda foi entregue? sim/não") [U] 06/12/2026.
2. Pendências da v2 que não bloquearam o fechamento: T-20 (texto novo do E03), T-21 (marcar como respondida), passo 2 do T-18; figuras 2, 3, 4, 5 e P1 a P3 com a resposta (prompts do Gemini).

## 📋 Backlog (aprovado, ainda não aplicado)
1. **Versão 3:** confirmação do remetente por e-mail (sim/não), ainda na linha rústica (ADR-17, atualização de 06/12/2026).
2. **Envio e confirmação direto pelo Órbita:** meta final; versão posterior à 3 (ADR-17).
3. **Registro:** etapa própria; vai servir à resposta e a outras partes do sistema (R-13) [U].
4. **Listar as solicitações:** depois do registro.
5. **Catálogo de erros:** já documentado em `requisitos/10-catalogo-de-erros.md`; E03 e E05 no código, E06 como proteção; faltam E01, E02 e E04 (versão a definir).

## 🔒 Decisões do dono do projeto (vigentes)
- Ver `arquitetura/08-decisoes-e-justificativas.md`.

## ⚠️ Riscos
- Ver `arquitetura/09-questoes-em-aberto-e-riscos.md`.