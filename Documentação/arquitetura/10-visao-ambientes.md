# 10 · Visão de ambientes

> **Para que serve:** separar onde se testa de onde vale de verdade, e dizer o que muda de um ambiente para outro.
> **Quem lê:** devs e equipe de tecnologia.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · ponto de vista Ambientes

![Figura 6 — Visão de ambientes](img/visao-ambientes.svg)

**Figura 6 — Visão de ambientes.** Mesmo código nos três ambientes; só o `config.js` muda.
Fonte: gerado no Gemini, 05/12/2026.

## Ambientes
| Ambiente | Onde | Leitor | Estado |
|---|---|---|---|
| Local | Mac do dono do projeto; capa e tela abertas por duplo clique. | nenhum: `leitorUrl` vazio, modo exemplo fictício. | existe |
| Teste | Gmail pessoal de teste + leitor publicado como app da web. | `leitorUrl` com o link do leitor de teste. | existe (o único com leitor) |
| Real | Caixa dedicada a solicitações. | definido pela equipe de tecnologia. | sem insumo (ver ADR-02 e ADR-13) |

## Regra de configuração
Tudo o que muda de um ambiente para outro é **configuração, nunca código** (ADR-10).

| Item | Onde está hoje | Segue a regra? |
|---|---|---|
| Link do leitor (`leitorUrl`) | `Protótipo/assets/js/config.js`, fora do Git; modelo em `config.exemplo.js`. | sim |
| Lista de palavras-chave (`PALAVRAS_CHAVE`) | Dentro do `Codigo.gs`. | não. Mudança no backlog (ver PAINEL). |
