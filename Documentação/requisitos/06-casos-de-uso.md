# 06 · Casos de uso

> **Para que serve:** descrever a interação do usuário com o sistema, do ponto de vista dele.
> **Quem lê:** devs e designers.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção)

## UC-01 · Visualizar a solicitação
- **Ator:** usuário (Comunicação).
- **Pré-condição:** um e-mail com palavra-chave chegou à caixa de teste.
- **Fluxo principal:**
  1. O usuário abre a capa (Entrada).
  2. O usuário escolhe Solicitação.
  3. O sistema lê a caixa e identifica o e-mail (RF-01, RF-02, RF-03).
  4. O sistema mostra o e-mail mais recente (RF-04).
- **Fluxos alternativos:**
  - 3a. Nenhum e-mail identificado: o sistema avisa (RF-06).
  - 3b. O leitor falha ou demora mais de 20 s: o sistema avisa o erro (RF-06).
  - 3c. Endereço do leitor não configurado: o sistema mostra o exemplo fictício (RF-07).
- **Pós-condição:** a caixa continua igual (RN-03).

O caminho técnico (passo a passo no código) está em `../arquitetura/06-visao-fluxo.md`.
