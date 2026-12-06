# 02 · Stakeholders e usuários

> **Para que serve:** listar quem usa o sistema ou é afetado por ele.
> **Quem lê:** design e desenvolvimento.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção)

| Papel | Relação com o sistema |
|---|---|
| Usuário (equipe de atendimento) | Visualiza o e-mail identificado e responde a solicitação. É o único usuário da tela. |
| Solicitante | Envia o e-mail e recebe a resposta por e-mail. Não usa o sistema. No teste, é fictício (example.com). |
| Dono do projeto | Decide o escopo e aprova as decisões. |
| Design e desenvolvimento | Constroem e mantêm o sistema. |
| Qualidade | Verifica cada requisito (`07-verificacao-e-evidencias.md`). Sem insumo: ainda não há pessoa dedicada; hoje o dono do projeto testa. |
| Operação e suporte | Põem o sistema no ar e atendem o usuário (`../operacao/`, `../usuario/`). Sem insumo: ainda não há equipe, porque não há ambiente real. |
| Equipe de tecnologia | Define a segurança se o sistema for para a prática (ver ADR-02). |

Perfil detalhado dos usuários: ver `../design/02-personas.md`.
