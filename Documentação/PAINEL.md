# PAINEL — Órbita Beta

Primeira leitura de qualquer chat novo. O sistema antigo está fora (arquivado em Desktop/PROTÓTIPO-NOVO; não ler nem gravar sem ordem do dono do projeto).

## 📍 Onde estamos (10/12/2026)
- Sistema mínimo, para provar que a lógica funciona (MVP): **1 tela** (Solicitação, que mostra o e-mail recebido), aberta a partir de uma capa (Entrada), e um **leitor** em Google Apps Script que lê a caixa de entrada e só devolve e-mails com palavra-chave. Até a v3, só lia e mostrava; na v4, também envia o e-mail de encerramento e verifica a caixa sozinho. A tela tem o botão **"Buscar solicitação"**, que lê a caixa de novo sem recarregar (RF-08).
- **Versão 2 (fechada):** resposta rústica (tratativa). Abaixo do cartão, "Responder solicitação" abre uma caixa de texto; "Responder via e-mail" abre o Gmail da caixa de teste já preenchido, e a pessoa envia por lá; "Marcar como respondida" (hoje "Marcar como enviada") dá o retorno visual, sem gravar (RF-09 a RF-11, RN-07 a RN-09, ADR-17). O leitor não mudou. **Espinha dorsal comprovada de ponta a ponta (T-19):** chega, é lida, é respondida e a resposta chega ao solicitante.
- **Versão 3 (fechada):** confirmação de entrega. A resposta leva no fim "Sua demanda foi entregue?" com os links Sim e Não; o solicitante clica e envia a confirmação pronta; o leitor (ainda somente leitura) separa as confirmações e liga cada uma à solicitação pelo código e pelo remetente; a tela mostra a faixa de entrega acima do cartão (RF-12 a RF-14, RN-10 a RN-12, ADR-18). Leitor v3 publicado em 06/12/2026 (descrição "v3 · confirmação de entrega (Sim/Não)"), corrigido nos testes (R-17). Ajuste visual pelo mockup do dono do projeto aplicado. **A informação circula nos dois sentidos:** a resposta vai e a confirmação de quem pediu volta para a tela.
- **Fonte por versão (ADR-19):** v0 a v3 estão nos documentos ISO das pastas. Da v4 em diante, a fonte é a ficha da versão, em `operacao/versoes/vN.md`. Os documentos ISO param na v3 até o fechamento de ciclo: regras, requisitos, erros e riscos novos (RN-13 em diante, RF-15 em diante, E07 a E09, R-19 em diante) estão só nas fichas.
- **Versão 6 (fechada 08/12/2026):** a mesma demanda aceita várias CAUs complementares; a tela mostra "CAU: 12345, 67890" (RN-21, RF-21). Teste simulado (T-32) passou; teste real (T-33) passou em 09/12/2026 ("CAU: 67890, 24680"). Complemento: uma resposta aberta por vez (RN-22); T-34, T-35 e T-35b passaram (10/12/2026). Revisão geral de consistência da v6 feita em 10/12/2026. Ficha: `operacao/versoes/v6.md`.
- **Versão 5 (fechada):** a demanda é ligada ao número da CAU (sistema de atendimento da tecnologia): o leitor reconhece sozinho o e-mail da CAU, compara o texto com os pedidos e a tela mostra o número no topo do cartão. Ficha: `operacao/versoes/v5.md`.
- **Versão 4 (fechada):** encerramento da demanda. O primeiro Sim (link ou escrito) encerra; a equipe encerra qualquer demanda com justificativa; o leitor envia o e-mail de encerramento e verifica a caixa sozinho. T-25 a T-29 passaram. Ficha: `operacao/versoes/v4.md`.
- **Diário de bordo:** `diario-de-bordo.html`, na raiz, conta a história versão por versão; o estado oficial continua aqui.
- Repositório: `viniciusassunes/orbita-beta` no GitHub (público). O que fica fora do Git: ver `prototipo/04-como-rodar.md`, passo 0.
- Mapa da documentação: ver `arquitetura/01-identificacao-e-visao-geral.md`. Pastas e arquivos do protótipo: `prototipo/02-implementacao-tecnica.md`.
- **Documentação** só em normas ISO, uma pasta por frente: `requisitos/` (ISO/IEC/IEEE 29148 + ISO/IEC 25010), `design/` (ISO 9241-210), `arquitetura/` (ISO/IEC/IEEE 42010), `operacao/` (ISO/IEC 20000-1) e `usuario/` (ISO/IEC/IEEE 26514) (ADR-15). Testes só no computador e só de funcionamento (ADR-16). Acessibilidade: ISO/IEC 40500 nível AA como piso e equidade como meta (ADR-12). Glossário em `glossario.md`.
- **Duas camadas (ADR-14):** documentação **neutra** (a documentação oficial do Órbita, nas pastas ISO: descreve o funcionamento, aplicável em qualquer lugar, sem citar ferramenta; tem marca) e documentação **de teste** em `prototipo/` (como o protótipo foi feito e testado, com as ferramentas; inclui o passo a passo em `prototipo/04-como-rodar.md`). Em produção, viram uma só. O material anterior está só em `ARQUIVO-TEMPORARIO.md`: consultar apenas se necessário.

## ▶️ Próxima ação
- ✅ **Versão 0 fechada** (05/12/2026, commit 4e84214). Provas em `prototipo/03-testes-realizados.md`.
- ✅ **Versão 1 fechada** (05/12/2026, commit 62ecc0b): busca só com palavra-chave (fecha R-06), ordem cronológica pela RN-04 (fecha R-07), `temPalavra_`, aviso de vazio "Nenhuma solicitação encontrada.". T-07, T-08, T-09 e T-10 em `prototipo/03-testes-realizados.md`.
- ✅ **Versão 2 fechada** (06/12/2026, commit 017880a): resposta rústica, T-11 a T-19 em `prototipo/03-testes-realizados.md` (10 descobertas do Gmail).
- ✅ **Versão 3 fechada** (06/12/2026; em construção: commit a5bae68; fechamento: commit cc42eda): confirmação de entrega, T-22 a T-24 em `prototipo/03-testes-realizados.md`. O leitor foi corrigido no T-22 (busca com e sem acento, remetente decodificado: R-17).
- ✅ **Versão 4 fechada** (06/12/2026; commits 97bb731, fd4f74c, 6f1ff3f, c724f2e, 30f7145, 4d39dc3, c254598, 56b486a; fechamento: 39ea429): encerramento da demanda, T-25 a T-29 na ficha `operacao/versoes/v4.md`, diagramas `v4-fluxo` e `v4-estados`.
- ✅ **Versão 5 fechada** (07/12/2026; fechamento: 2b3aeb0; revisão final: a4444bb): número da CAU ligado à demanda, captado sozinho e mostrado no topo do cartão. T-30, T-31 e T-31b na ficha `operacao/versoes/v5.md`, diagrama `v5-fluxo`. Telas sem cache desde 08/12/2026 (dispensa Cmd+Shift+R). Avisos E01, E02 e E04 na tela em 08/12/2026 (complemento da v5, testado no simulado; commit 33b808f).
- ✅ **Versão 6 fechada** (08/12/2026; commits 2f2d5a2 e fef9531): várias CAUs na mesma demanda (RN-21, RF-21), T-32 simulado passou, T-33 real passou (09/12/2026), diagrama `v6-fluxo`. Ficha `operacao/versoes/v6.md`.
1. **Começar por aqui:** fila antes da v7 [U] 09/12/2026: (a) ✅ T-33 real passou (09/12/2026; achado: número de CAU de teste precisa ser inédito na caixa, ver ficha v6); (b) ✅ lista de textos pelo princípio raiz (ADR-20) aprovada e aplicada em 09/12/2026: 9 de 11 trocados, 2 mantidos ("Aguardando a confirmação do solicitante.", "Responder via e-mail"); textos em `design/07-conteudo-e-mensagens.md`; testado no modo exemplo e com leitor simulado; (c) ✅ regra "uma resposta aberta por vez" construída em 09/12/2026 (RN-22, opção B [U]): com a resposta aberta, "Responder via e-mail" some; "Cancelar" libera outra; "Marcar como enviada" (nome único para a 1ª resposta e o complemento [U]; antes "Marcar como respondida") fecha a resposta (botões somem, fica o aviso verde) e aparecem "Complementar resposta" para outra (RN-09 mantida) e "Encerrar e voltar ao início" (fecha a operação; a tela volta sem solicitação até nova busca). T-34 simulado passou (21 de 21, com a regressão do T-21); T-35 real passou (09/12/2026, 2 ciclos); T-35b real passou (10/12/2026, 4 de 4). Falta o diagrama da RN-22 (prompt do Gemini entregue). (d) ✅ revisão geral da v6 (10/12/2026): código, ficha, requisitos, design, glossário, manual, FAQ e como-rodar com os mesmos nomes e textos; achados que mudam regra aguardam aprovação. Ficha `operacao/versoes/v6.md`, complemento. Depois: **v7 = registro**, entendido como o 3º ambiente [U] 08/12/2026 22:25 (⚠ a confirmar: o backlog antigo, abaixo, tratava registro e 3º ambiente como etapas separadas). Em aberto para o registro: vários pedidos ligados à mesma CAU.
2. Operação: acionador de tempo do encerramento **removido** em 08/12/2026 [U]; o encerramento roda à mão no editor (`processarEncerramentos`). Motivo: a conta de teste estourou o limite diário do Gmail ("Serviço chamado muitas vezes no mesmo dia: gmail") e a busca real ficou bloqueada por até ~24 h. No ambiente real, a cota é outra (a definir).
3. Risco do ambiente de teste: a conta pessoal (solicitante) está com o armazenamento quase cheio; se encher, os envios param.
4. ✅ Pendências da v2 encerradas: T-20 passou (08/12/2026); T-21 e passo 2 do T-18 passaram (09/12/2026, leitor real). Achado: 3 rascunhos de teste ficaram no Gmail da caixa de teste (apagar à mão). Revisão da v2 com as figuras 1 a 6 e P1 a P4 atualizadas: 06/12/2026, commit 4c4498b.

## 🧭 Versão 4 · decisões já tomadas [U] 06/12/2026
- O leitor passa a **enviar** e a **rodar sozinho** (sem depender de alguém abrir a tela).
- O solicitante responde Sim ou Não **na mesma conversa** da resposta.
- O **primeiro Sim encerra** a demanda.
- Ao encerrar, sai um e-mail de encerramento automático, **sem a opção Não** e com o link "Abrir nova solicitação" (assunto "Solicitação ABC", RN-18).
- Na tela, botão **"Encerrar solicitação"** com justificativa obrigatória; vale como o último evento (mesma regra da entrega: vale o mais recente) e fica registrado: a justificativa e que a demanda foi encerrada.
- Na tela, a faixa "encerrada" é azul-escuro (cor do logo), com texto e ícone claros; cada situação tem um ícone de forma própria [U] 06/12/2026 22:23 (substitui "mesmo verde da entregue").
- A equipe pode encerrar **qualquer** demanda, inclusive a contestada. Encerrou, está encerrado: sem exceção [U] 06/12/2026.
- Decisão [U] 06/12/2026 20:15: o solicitante confirma pelos **dois jeitos**: os links da v3 (e-mail separado, ligado pelo código) ou escrevendo Sim ou Não em resposta ao e-mail da equipe. O primeiro Sim, de qualquer um dos dois, encerra.
- Decisão [U] 06/12/2026 20:17: quando a equipe encerra, o solicitante recebe o e-mail de encerramento **com a justificativa** (cópia para a caixa).
- Decisão [U] 06/12/2026 20:39: os campos calculados pelo leitor (v3: `entrega`, `entrega_em`; v4: `estado`, `encerrada_em`, `encerrada_por`, `justificativa`, `primeiro_sim_em`) são **elementos internos e temporários**: existem só para validar a funcionalidade, não aparecem ao usuário como campos (a tela mostra só a faixa) e não são gravados em lugar nenhum. Campo ou situação novos só depois de debater com o dono do projeto.
- Decisão [U] 06/12/2026 19:53: o leitor deixa de ser **somente leitura** na v4 (ganha permissão de enviar e checa a caixa sozinho). Substitui a regra de 05/12 (RN-03 muda na v4).

## 📐 Fechamento de ciclo [U] 06/12/2026 22:41
- A documentação completa (os documentos ISO, as demais figuras, o Diário e o design/05) só será feita se a equipe quiser dar continuidade ao projeto. Até lá, cada versão tem só PAINEL + ficha + diagramas da versão (mínimo 1, sem limite).

## 🧭 Versão 5 · decisões já tomadas [U] 06/12/2026
- A demanda precisa ser ligada a 3 ambientes: e-mail (pronto), CAU (v5) e um 3º ambiente de gestão de projetos (v6).
- A CAU chega depois do pedido: a tecnologia faz a triagem e manda à caixa do departamento um e-mail com o mesmo texto do pedido e o número da CAU. A demanda entra sem número; o sistema captura o número quando a CAU chega.
- Ordem da regra [U]: 1) o e-mail tem a palavra CAU; 2) traz o número; 3) o texto é comparado com as solicitações para achar a correspondente.
- Identificação automática, sem botão [U]. A tela mostra o número da solicitação exibida; os casos com várias solicitações se provam pela função de diagnóstico do leitor.
- Formato suposto para o teste [U] 23:36: a chave `CAU<número>` no assunto (CAU colado ao número; ex.: CAU12345) [U] 00:45. Para não travar o teste, também valem CAU-12345 e CAU 12345 (RN-19). O formato real fica a definir no ambiente real.
- CAU sem número [U] 23:41 (substitui a decisão de 23:40, "sem aviso"): a demanda é atendida normalmente e a tela mostra "CAU: número não recebido" (texto de 09/12/2026). O sistema avisa o solicitante por e-mail, com cópia para a caixa, para ele abrir uma nova CAU com o mesmo conteúdo: quem aciona o outro departamento é o solicitante, que controla as solicitações. O aviso é o registro de que veio CAU sem número e não é enviado duas vezes. Fica fora da v5: construir depois, junto com o critério de origem da CAU (é ele que permite reconhecer uma CAU sem número).
- Objetivo da v5 [U]: provar que o sistema capta uma CAU com número e a liga à solicitação. Nada além.

## 📋 Backlog (aprovado, ainda não aplicado)
- **Aviso de CAU sem número (regra decidida, construir depois da v5):** ver "Versão 5 · decisões".
- **Critério de origem da CAU (a definir):** no ambiente real, a CAU será reconhecida por vir da caixa do sistema que a cria, e não só pela chave no assunto. Genérico por enquanto, sem endereço de teste [U].
- **Ordem das próximas versões [U] 06/12/2026:** v6 = 3º ambiente (gestão de projetos); depois, a lista de solicitações. Atualizado [U] 08/12/2026: a v6 passou a ser "várias CAUs na mesma demanda"; o 3º ambiente vem depois dela. Atualizado [U] 08/12/2026 22:25: v7 = registro (= 3º ambiente; ⚠ a confirmar, ver "Começar por aqui").
- **Lista de solicitações (opção A aprovada [U]):** banco temporário em JS, só na memória do navegador, alimentado pelo leitor (até 20 itens), sem gravar nada e sem armazenamento local. Vem depois da v6. Substitui o item 4 abaixo quanto à ordem (antes: "depois do registro").
1. **Envio e confirmação direto pelo Órbita:** meta final; versão posterior à 3 (ADR-17). Inclui a resposta com botões Sim e Não no lugar dos links longos (R-14) [U] 06/12/2026.
2. ✅ **"Resposta enviada" na faixa:** feito na v4 (faixa "recebida" antes da resposta; "aguardando" diz "Resposta enviada em …").
3. **Registro:** etapa própria; vai servir à resposta e a outras partes do sistema (R-13) [U].
4. **Listar as solicitações:** depois do registro.
5. ✅ **Catálogo de erros:** já documentado em `requisitos/10-catalogo-de-erros.md`; E03 e E05 no código, E06 como proteção; E01, E02 e E04 na tela desde 08/12/2026 (complemento na ficha `operacao/versoes/v5.md`).

## 🔒 Decisões do dono do projeto (vigentes)
- Ver `arquitetura/08-decisoes-e-justificativas.md`. Documentação a partir da v4: ADR-19 (enxuta: PAINEL + ficha da versão + no mínimo 1 diagrama da versão; o resto só no fechamento de ciclo, que só acontece se a equipe der continuidade).

## ⚠️ Riscos
- Ver `arquitetura/09-questoes-em-aberto-e-riscos.md`.