# 01 · Contexto de uso

> **Para que serve:** descrever quem usa, para quê e em que condições.
> **Quem lê:** design e desenvolvimento.
> **Referência:** ISO 9241-210 (só nomes de seção)

| Item | Hoje |
|---|---|
| Usuário | Equipe que atende as solicitações (ver `02-personas.md`). |
| Tarefa | Ver a solicitação que chegou por e-mail (UC-01) e respondê-la (UC-02). |
| Equipamento | Navegador web. Sem insumo: os equipamentos reais dos usuários ainda não foram levantados. |
| Ambiente | Sem insumo: ainda não foi observado o uso real. |
| Uso atual | Apresentação e prova de conceito. |

## Princípio: acessibilidade como piso, equidade como meta [U]
- **Piso:** a ISO/IEC 40500 (WCAG 2.0), nível AA, é o mínimo obrigatório (RNF-09 a RNF-14).
- **Meta:** ir além da conformidade e buscar a **equidade**. Pessoas com diferentes capacidades, contextos e recursos devem chegar a um **resultado equivalente**, e não só ter acesso.
- **Na prática:** toda decisão de design considera quem fica em desvantagem (deficiência, equipamento, conexão, idioma, letramento digital) e prefere a solução que reduz essa diferença.
- Decisão: ADR-12.
