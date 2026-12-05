# 03 · Notas de versão

> **Para que serve:** registrar o que cada versão entrega, o que foi provado e o que ainda falha.
> **Quem lê:** todas as frentes.
> **Referência:** ISO/IEC 20000-1 (só nomes de seção) · gestão de mudanças e liberação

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
- R-05: sem resposta do leitor na simulação de celular.
- Catálogo de erros: E01, E02 e E04 ainda não estão no código.

**Ajuste depois da entrega (05/12/2026)**
- Lista de palavras-chave saiu do código e foi para a configuração do leitor (RNF-15).
- RN-06 e E03 no código: lista vazia → leitor recusa a leitura, com o texto aprovado do E03.
- Provado em 05/12/2026: T-02b (filtro com a lista na configuração) e T-06 (lista vazia).

Ambiente: teste.
