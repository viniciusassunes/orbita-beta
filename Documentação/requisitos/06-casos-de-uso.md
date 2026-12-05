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

O caminho passo a passo está em `../arquitetura/06-visao-fluxo.md`.
