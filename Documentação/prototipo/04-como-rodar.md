# 04 · Como rodar o protótipo

> **Para que serve:** passo a passo para pôr o protótipo no ar com as ferramentas do teste.
> **Quem lê:** desenvolvimento.
> **Referência:** —

## 0 · Pegar os arquivos
O código está no repositório `viniciusassunes/orbita-beta` no GitHub (público). Três itens ficam fora do Git (ver `.gitignore`):
- `Protótipo/assets/js/config.js`: tem o link real do leitor. Crie a partir de `config.exemplo.js` (passo 2).
- `Protótipo/assets/fonts/monument-extended-light.ttf`: fonte comercial. Sem ela, a frase da capa e o botão usam uma fonte sem serifa do sistema.
- `Documentação/ARQUIVO-TEMPORARIO.md`: material antigo, só local.

## 1 · Pôr o leitor no ar
1. Entre em script.google.com com a conta Gmail de **teste**.
2. Crie um projeto novo e cole todo o conteúdo de `Protótipo/apps-script/Codigo.gs` no editor. Salve.
3. Clique na engrenagem (Configurações do projeto) → Propriedades do script → Adicionar propriedade. Nome: `PALAVRAS_CHAVE`. Valor: as palavras separadas por ponto e vírgula, por exemplo `reunião;alinhamento`. Salve. Sem ela, o leitor recusa a leitura (E03). Para testar a lista vazia, use `;` (o Apps Script não aceita valor vazio).
4. Volte ao editor, escolha a função `testar` e clique em Executar. Autorize o acesso ao Gmail (leitura e, desde a v4, envio do e-mail de encerramento). Para ver só as confirmações de entrega lidas (versão 3), rode `testarConfirmacoes`.
5. Confira no registro de execução se os e-mails com palavra-chave aparecem.
6. Clique em Implantar → Nova implantação → tipo **App da web**, com "Executar como: eu" e "Quem pode acessar: qualquer pessoa".
7. Copie o endereço que termina em `/exec`.

Ao mudar o código: Implantar → Gerenciar implantações → editar → **Nova versão**, e preencha sempre o campo **Descrição** com a versão e o que mudou (ex.: "v3 · confirmação de entrega (Sim/Não)") [U] 06/12/2026. O endereço continua o mesmo.
Ao mudar só as palavras-chave: edite a propriedade e salve. Vale na próxima busca, sem nova versão.

### Antes de testar (v4 em diante)
- Propriedades do script: `PALAVRAS_CHAVE` (ex.: `reunião;alinhamento`) e `DEPARTAMENTO` (opcional; sem ela, vale "ABC", usado no assunto "Solicitação ABC", RN-18). Ao trocar um valor, mexer **só no campo Valor**: escrever no campo Propriedade apaga a propriedade (ocorrido no T-18 e no T-20).
- Leitura automática (v9): na página Acionadores do editor, criar um acionador para `leituraAutomatica`, baseado no tempo, contador de minutos, a cada 5 minutos. A tela Solicitação aberta se atualiza sozinha. `testarLeituraAutomatica` mostra a primeira e a última leitura e as demandas com Sim pendente, sem enviar nada.
- Encerramento: a leitura automática encerra as demandas com Sim recebido depois da primeira leitura automática (RN-27). Para as anteriores, rodar `processarEncerramentos` à mão no editor. Não criar acionador para `processarEncerramentos`: a 1 minuto, ele estourou a cota diária do Gmail em 08/12/2026.
- CAU: `testarCaus` no editor lista cada CAU lida, o número e a qual solicitação ficou ligada (ou "complementar").
- Cota: cada busca e cada rodada do encerramento gastam chamadas ao Gmail. Se a tela mostrar "A atualização falhou: o leitor não pôde ser acessado." e o registro de execução disser "Serviço chamado muitas vezes no mesmo dia: gmail", esperar o limite zerar (até ~24 h).
- Testes no modo exemplo (`leitorUrl` vazio) não usam o leitor nem a cota (ex.: T-21, passo 2 do T-18).
- Contas: solicitante e caixa de teste em janelas separadas do navegador, cada uma com a sua conta.

### Como cada passo de teste é escrito [U] 09/12/2026
- Cada teste abre com o **motivo**, em uma frase.
- Cada passo tem dois campos: **Ação** (o que a pessoa faz, num lugar só) e **Esperado** (o que a tela deve mostrar, com o texto exato).
- Texto a copiar (assunto, corpo, valor) fica num bloco à parte, um por texto.
- Texto colado durante o teste se explica sozinho (ADR-20, vale para mensagens e testes): `TESTE <ID> · <o que faz> · Espera: <o que deve acontecer>`. Assunto de pedido de teste mantém a palavra-chave no começo (ex.: "Reunião M · TESTE T-33 · …").

## 2 · Apontar a tela para o leitor
1. Se `config.js` não existir, copie `Protótipo/assets/js/config.exemplo.js` com o nome `config.js`, na mesma pasta.
2. Arquivo:
`Protótipo/assets/js/config.js`
3. Cole o endereço em `leitorUrl`. Se ficar vazio, a tela mostra o exemplo fictício.
4. Versão 2: em `contaResposta`, escreva o endereço da conta Gmail de **teste** (a que responde). Se ficar vazio, o Gmail abre na conta padrão do navegador. **Atenção:** a caixa de teste precisa estar com login no mesmo perfil do navegador em que a tela abre; se não estiver, o Gmail ignora a `contaResposta` sem avisar e abre a conta com login (T-14).

Nunca suba o `config.js` para o GitHub: o repositório é público e o link devolve os e-mails (R-01).

## 3 · Abrir a capa e a tela
1. Abra a capa, `Protótipo/entrada.html`, com duplo clique.
2. Clique no atalho Solicitação. Deve aparecer a lista das solicitações (e-mails de teste com palavra-chave), a mais recente no topo.
3. Para atualizar sem recarregar a página, clique em "Atualizar solicitações".
4. Para ver uma solicitação, clique no olho do item: ela abre numa janela sobre a lista, com o número COM e as datas no topo. Para sair: X no topo da janela, tecla Esc ou clique fora. O X da faixa de situação esconde o aviso até reabrir a janela.
5. Para responder, na janela: "Responder solicitação" → escreva → "Responder via e-mail". O Gmail abre em nova aba, preenchido; confira a conta (canto de cima) e envie por lá. Depois, "Marcar como enviada"; para outra resposta, "Complementar resposta"; para fechar, "Encerrar e voltar ao início" (RN-22).
6. Versão 3: na conta do solicitante, abra a resposta e clique em "Sim" ou "Não"; o Gmail abre a confirmação pronta; envie sem mudar o assunto. Na tela, clique em "Atualizar solicitações": a etiqueta do item muda, e a janela mostra a faixa de entrega.
   - Só para ver o visual da faixa "Entrega confirmada pelo solicitante.", sem leitor (modo exemplo): abra `Protótipo/solicitacao.html?exemplo=validada` e clique no olho do 1º item. Com o leitor configurado, a chave não vale.
7. Para voltar à capa, clique no logo ou na seta de voltar.

## 4 · Depois da apresentação
Desative a implantação (ver R-01 em `../arquitetura/09-questoes-em-aberto-e-riscos.md`).

Estado: passo a passo usado nos testes de 05/12/2026 (RF-04 comprovado) e de 06/12/2026 (versão 2, ponta a ponta no T-19; versão 3, T-22).
