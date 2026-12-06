# 10 · Visão de ambientes

> **Para que serve:** separar onde se testa de onde vale de verdade, e dizer o que muda de um ambiente para outro.
> **Quem lê:** desenvolvimento, operação e equipe de tecnologia.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · ponto de vista Ambientes

![Figura 6 — Visão de ambientes](img/visao-ambientes.svg)

**Figura 6 — Visão de ambientes.** Mesmo código nos três ambientes; só a configuração muda.
Fonte: elaboração própria, 06/12/2026 (versão 2).

## Ambientes
| Ambiente | Para quê | Caixa e leitor | Estado |
|---|---|---|---|
| Local | Desenvolver e ver a tela sem dados reais. | Nenhum: leitor não configurado, modo exemplo fictício. | existe |
| Teste | Provar a lógica com e-mails fictícios. | Caixa de teste pessoal (ADR-03) e leitor de teste. | existe (o único com leitor) |
| Real | Uso de verdade. | Caixa dedicada a solicitações; leitor definido pela equipe de tecnologia. | sem insumo: ainda não há ambiente real (ADR-02, ADR-13) |

Como cada ambiente foi montado no protótipo: `../prototipo/01-correspondencia.md`.

## Regra de configuração
Tudo o que muda de um ambiente para outro é **configuração, nunca código** (ADR-10, RNF-15).

| Item | Segue a regra no protótipo? |
|---|---|
| Endereço do leitor | sim |
| Conta que responde (versão 2) | sim |
| Lista de palavras-chave | sim: fica na configuração do leitor, fora do código (`../prototipo/01-correspondencia.md`). |
| Limites (quantidade por busca, tamanho do corpo, tempo máximo de espera) | não: estão no código. Sem item no backlog ainda. |
