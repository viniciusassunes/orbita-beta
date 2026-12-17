# 06 · Casos de uso

> **Para que serve:** descrever a interação do usuário com o sistema, do ponto de vista dele.
> **Quem lê:** produto, design, desenvolvimento e suporte.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção)

## UC-01 · Visualizar a solicitação
- **Ator:** usuário (equipe de atendimento).
- **Pré-condição:** um e-mail com palavra-chave chegou à caixa de solicitações.
- **Fluxo principal:**
  1. O usuário abre a capa (Entrada).
  2. O usuário escolhe o atalho Solicitação.
  3. O sistema lê a caixa e identifica o e-mail (RF-01, RF-02, RF-03).
  4. O sistema mostra o e-mail mais recente (RF-04).
- **Fluxos alternativos:**
  - 3a. Nenhum e-mail identificado: o sistema avisa (RF-06).
  - 3b. O leitor falha ou passa do tempo máximo de espera: o sistema avisa o erro (RF-06, `10-catalogo-de-erros.md`).
  - 3c. Leitor não configurado no ambiente: o sistema mostra o exemplo fictício (RF-07).
  - 4a. O usuário clica em "Buscar solicitação": o sistema lê a caixa de novo, sem recarregar a página, e troca o que está na tela (RF-08).
  - 4b. O e-mail mostrado foi apagado ou arquivado na caixa: na próxima busca ele some, e aparece o próximo mais recente ou "Nenhuma solicitação encontrada." (RF-08).
  - 4c. O usuário volta à capa pelo logo ou pela seta de voltar (RF-05).
- **Pós-condição:** a caixa continua igual (RN-03).

## UC-02 · Responder a solicitação
- **Ator:** usuário (equipe de atendimento).
- **Pré-condição:** a tela Solicitação mostra uma solicitação (UC-01).
- **Fluxo principal:**
  1. O usuário lê a solicitação e avalia o pedido.
  2. O usuário clica em "Responder solicitação" (RF-09).
  3. O sistema abre a caixa de texto, com o foco nela, e mostra para quem e com que assunto a resposta vai sair (RN-08).
  4. O usuário escreve a resposta e clica em "Responder via e-mail".
  5. O sistema abre, em nova aba, a tela de escrever do serviço de e-mail, já preenchida (RF-10, RN-08), e avisa na tela.
  6. O usuário confere e envia pelo serviço de e-mail.
  7. De volta à tela, o usuário clica em "Marcar como enviada" e vê a mensagem de sucesso (RF-11, RN-09).
- **Fluxos alternativos:**
  - 4a. A resposta está vazia: o sistema não abre nada e avisa (RN-07, E05).
  - 4b. O usuário clica em "Cancelar": a caixa fecha e o texto é apagado (RF-09).
  - 5a. O navegador bloqueia a nova aba: o sistema avisa (E06) e mantém o texto.
  - 5b. O usuário clica em "Buscar solicitação": a seção fecha e o texto é descartado (RF-09).
  - 5c. Com a resposta aberta, "Responder via e-mail" some e o texto fica só para leitura: uma resposta aberta por vez (RN-22, ficha `../operacao/versoes/v6.md`).
  - 7a. O usuário clica em "Complementar resposta": a caixa reabre limpa para outra resposta (RN-09, RN-22).
  - 7b. O usuário clica em "Encerrar e voltar ao início": a tela fica sem solicitação, com "Resposta encerrada. A resposta não foi gravada."; a demanda não é encerrada (RN-22).
- **Pós-condição:** a solicitação original e a caixa continuam iguais (RN-03). O Órbita não registra que houve resposta: a marcação do passo 7 é só visual (RN-09).

## UC-03 · Confirmar a entrega (versão 3)
- **Ator:** solicitante (quem enviou a solicitação); o usuário (equipe de atendimento) vê o resultado.
- **Pré-condição:** o solicitante recebeu a resposta preparada com a pergunta "Sua demanda foi entregue?" (UC-02, RF-12).
- **Fluxo principal:**
  1. O solicitante clica em "Sim" ou "Não" no fim da resposta.
  2. O serviço de e-mail do solicitante abre a confirmação já pronta, para a caixa de solicitações (RN-12).
  3. O solicitante envia sem mudar o assunto.
  4. O usuário clica em "Buscar solicitação" (RF-08).
  5. O sistema lê a confirmação, liga à solicitação (RF-13, RN-11) e mostra na faixa "Entrega validada pelo solicitante." ou "O solicitante contestou a entrega." (RF-14).
- **Fluxos alternativos:**
  - 1a. O solicitante não responde: a faixa continua "Aguardando a confirmação do solicitante.".
  - 3a. O solicitante muda o assunto: a confirmação não liga a nada e a faixa continua "aguardando" (RN-11).
  - 3b. Outra pessoa envia a confirmação: não vale (RN-11).
  - 3c. O solicitante envia Sim e depois Não (ou o contrário): vale a mais recente (RN-11).
- **Pós-condição:** a caixa continua igual (RN-03). A confirmação não aparece como solicitação (RN-10).

O caminho passo a passo está em `../arquitetura/06-visao-fluxo.md`.
