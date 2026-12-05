# 03 · Notas de versão

> **Para que serve:** registrar o que cada versão entrega, o que foi provado e o que ainda falha.
> **Quem lê:** todas as frentes.
> **Referência:** ISO/IEC 20000-1 (só nomes de seção) · gestão de mudanças e liberação

## Versão 1 · 05/12/2026 (commit 62ecc0b)
**Entrega (leitor e um texto da tela)**
- Busca na caixa só com as palavras-chave; o limite de quantidade vale depois desse filtro (RF-01, fecha R-06).
- Ordem cronológica: o mais recente é a maior data e hora da mensagem original (RN-04, fecha R-07).
- Nome interno da confirmação da palavra-chave ajustado à convenção de código (ADR-06).
- Tela: o aviso de vazio passou de "Nenhum e-mail recebido." para "Nenhuma solicitação encontrada." [U].

**Provado**
- T-07 (ordem cronológica, RN-04) e T-08 (busca restrita, RF-01) passaram em 05/12/2026.
- T-09: a busca da caixa de teste ignora acentos.
- T-10 (regressão): passou por completo (T-01, T-02, T-04, T-06 e a tela vazia com o texto novo; complementos de 05/12/2026, 23:30 e 23:32).
- Detalhes: `../prototipo/03-testes-realizados.md`.

**Problemas conhecidos**
- R-08: a busca da caixa acha só palavras inteiras.
- R-09: o limite de quantidade corta antes da ordem cronológica, se houver mais conversas com palavra-chave que o limite.
- R-04 continua aberto.

Ambiente: teste.

## Versão 0 · 05/12/2026
**Entrega**
- Leitura da caixa, filtro por palavra-chave e entrega à tela (RF-01 a RF-03).
- Tela Solicitação com o e-mail mais recente, capa Entrada e navegação (RF-04, RF-05).
- Avisos de vazio e de erro, e modo exemplo (RF-06, RF-07).
- Botão "Buscar solicitação" (RF-08).

**Provado**
- RF-01 a RF-04 e RF-08 (`../requisitos/07-verificacao-e-evidencias.md`).

**Problemas conhecidos**
- R-04: nome e endereço reais aparecem na tela.
- Catálogo de erros: E01, E02 e E04 ainda não estão no código.

**Ajuste depois da entrega (05/12/2026)**
- Lista de palavras-chave saiu do código e foi para a configuração do leitor (RNF-15).
- RN-06 e E03 no código: lista vazia → leitor recusa a leitura, com o texto aprovado do E03.
- Provado em 05/12/2026: T-02b (filtro com a lista na configuração) e T-06 (lista vazia).

Ambiente: teste.
