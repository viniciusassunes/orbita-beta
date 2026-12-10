# 09 · Questões em aberto e riscos

> **Para que serve:** listar o que ainda não está resolvido e o que pode dar errado.
> **Quem lê:** desenvolvimento, operação e equipe de tecnologia.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · questões em aberto

## Abertos

### R-01 · Canal de entrega sem controle de acesso
No protótipo, o endereço do leitor abre sem login e devolve os e-mails com palavra-chave.
- **Mitigação:** não divulgar o endereço e desativar o leitor depois de cada apresentação (`../operacao/01-implantacao-e-configuracao.md`). Na produção: `11-seguranca-e-privacidade.md`.

### R-04 · Dados reais na tela
O nome e o endereço reais das contas aparecem na tela Solicitação. Confirmado no teste de 05/12/2026 (`../prototipo/03-testes-realizados.md`).
- **Mitigação:** pendente. Ver `11-seguranca-e-privacidade.md`.

### R-08 · A busca da caixa acha só palavras inteiras
Desde a versão 1, o leitor pede à caixa só as conversas com palavra-chave e depois confirma a RN-01 na mensagem original. A busca da caixa acha palavras inteiras: a palavra-chave dentro de outra palavra (ex.: "alinhamento" dentro de "desalinhamento") passa na RN-01, mas a busca da caixa pode não trazer, e então o e-mail não aparece. Nunca entra e-mail sem palavra-chave: a confirmação final segue a RN-01.
- Acentos: sem risco no protótipo. A busca da caixa de teste ignora acentos (T-09, 05/12/2026).
- **Mitigação:** pendente. Regras de busca da caixa institucional: a definir no ambiente real.

### R-09 · Limite de quantidade antes da ordem cronológica
A caixa devolve as conversas pela última atividade (inclui respostas), e a quantidade máxima por busca corta essa lista antes da ordenação da RN-04. Só acontece se houver mais conversas com palavra-chave do que o limite: uma conversa com mensagem original mais nova pode ficar de fora, atrás de conversas mais antigas que receberam resposta.
- **Mitigação:** pendente. Proposta [IA]: aceitar no protótipo (caixa de teste com poucos e-mails); no ambiente real, a definir junto com os limites da caixa institucional.

### R-10 · A resposta pode sair fora da conversa da solicitação
A abertura preenchida do serviço de e-mail cria um e-mail **novo**, com "Re:" no assunto, e não uma resposta dentro da mesma conversa. O solicitante pode recebê-la separada do pedido original.
- **Confirmado (06/12/2026):** no protótipo, a resposta chegou ao solicitante separada da conversa do pedido (`../prototipo/03-testes-realizados.md`, T-13).
- **Mitigação:** aceito na versão 2 (rústica). Solução de fato: envio direto pelo Órbita, dentro da conversa (versão posterior à 3, ADR-17).

### R-11 · A resposta pode sair da conta errada
O serviço de e-mail abre na conta padrão do navegador, que pode não ser a caixa de solicitações.
- **Confirmado (06/12/2026, T-14):** sem a configuração, abre a conta padrão do navegador. Com a configuração, só abre a conta certa se ela tiver login no navegador em uso; sem login, o serviço de e-mail abre outra conta **sem avisar**. Nos dois casos, a escrita é salva como rascunho na conta que abriu.
- **Mitigação:** configuração do ambiente "conta que responde" (I-04), comprovada no T-13. Login na conta que responde, no navegador usado, é pré-condição da resposta rústica (manual do usuário). O usuário confere o remetente antes de enviar. Solução de fato: envio direto pela caixa de solicitações (versão posterior à 3, ADR-17).

### R-12 · Resposta longa não abre no serviço de e-mail
O texto vai preenchido no endereço de abertura do serviço de e-mail, que tem tamanho máximo.
- **Confirmado (06/12/2026, T-16):** no protótipo, até ~3.750 caracteres com acentos abre inteiro; a partir de ~4.375, o serviço de e-mail recusa e não abre nada (não corta). O limite é do endereço, não do texto.
- **Mitigação:** aceito na versão 2, sem regra nem aviso na tela [U] 06/12/2026. Some com o envio direto (versão posterior à 3, ADR-17).

### R-13 · O Órbita não sabe que a solicitação foi respondida
Nada é gravado: depois de responder, a mesma solicitação continua na tela. Fora do escopo da versão 2. "Marcar como enviada" (RF-11; antes "Marcar como respondida") dá retorno visual, mas não grava (RN-09).
- **Mitigação:** registrar e listar as solicitações, numa etapa própria (o registro também vai servir a outras partes do sistema) [U] 06/12/2026.

### R-14 · Links de confirmação longos e crus
A abertura preenchida do serviço de e-mail só aceita texto puro: os links Sim e Não aparecem inteiros, longos, no e-mail do solicitante. Também ocupam parte do tamanho máximo do endereço de abertura (R-12), o que reduz o texto possível da resposta.
- **Confirmado (06/12/2026, T-22):** funciona, mas é feio. O ponto final depois do link fica fora dele.
- **Mitigação:** aceito na versão 3 [U] 06/12/2026. Solução de fato: resposta enviada pelo Órbita, com botões (versão posterior, ADR-17, ADR-18).

### R-15 · Assunto alterado ou confirmação de outra conta
Se o solicitante mudar o assunto da confirmação, ou enviar de outra conta, a confirmação não liga a nada (RN-11) e a faixa continua "aguardando", sem aviso.
- **Mitigação:** o corpo da confirmação pede "Envie este e-mail sem mudar o assunto". Recusa comprovada em 06/12/2026 (T-24): assunto alterado e outra conta não mudam a faixa. Falta o aviso: aceito na versão 3.

### R-16 · A confirmação depende do serviço de e-mail do solicitante
O link abre a escrita de e-mail de um serviço específico. Solicitante que usa outro serviço pode não conseguir abrir a confirmação pronta.
- **Mitigação:** pendente. No protótipo, o solicitante usa o mesmo serviço da caixa (`../prototipo/01-correspondencia.md`). No ambiente real: a definir; resolve-se com a resposta enviada pelo Órbita (ADR-18).

### R-17 · A busca do serviço de e-mail varia conforme o canal
A mesma busca pode achar um e-mail na tela do serviço e não achar pela integração do leitor (ex.: diferença de acento). Endereços também podem chegar codificados.
- **Confirmado (06/12/2026, T-22 passo 7):** a confirmação não ligava por causa disso.
- **Mitigação:** o leitor busca as duas formas do termo e decodifica o endereço antes de comparar. Regra para o ambiente real: conferir cada busca pela integração, não só na tela.

### R-18 · Confirmações antigas saem da leitura
O leitor lê só uma quantidade máxima de conversas de confirmação por busca (RF-13), e as confirmações ficam acumuladas na caixa. Passado esse número, as confirmações mais antigas deixam de ser lidas e a solicitação delas volta a "aguardando", sem aviso.
- **Mitigação:** sem efeito no protótipo (poucas confirmações). Resolve-se com o registro (backlog): a entrega fica gravada e não depende de reler a caixa. Até lá, limite configurável.

## Fechados

### R-06 · E-mail com palavra-chave fora da leitura
- **Estado:** fechado no código da versão 1 (05/12/2026): o leitor pede à caixa só as conversas com palavra-chave, e o limite de quantidade passa a valer depois desse filtro (RF-01). Comprovado no T-08 (05/12/2026). Limitação que sobra: R-08.

### R-07 · "Mais recente" segue a conversa
- **Estado:** fechado no código da versão 1 (05/12/2026): "mais recente" passou a ter definição exata na RN-04 (maior data e hora da mensagem original), e o leitor ordena por ela. Comprovado no T-07 (05/12/2026). Limitação que sobra: R-09.

### R-05 · Fora do escopo
- **Estado:** retirado em 05/12/2026: teste em celular fora do protótipo beta (ADR-16).

### R-02 · Lista vazia libera tudo
- **Estado:** fechado em 05/12/2026. Lista vazia agora faz o leitor recusar a leitura (RN-06, E03), comprovado no teste T-06 (`../prototipo/03-testes-realizados.md`).

### R-03 · Teste com o leitor real
- **Estado:** fechado em 05/12/2026. A tela Solicitação mostrou o e-mail de teste lido pelo leitor real (RF-04 comprovado em `../requisitos/07-verificacao-e-evidencias.md`).
