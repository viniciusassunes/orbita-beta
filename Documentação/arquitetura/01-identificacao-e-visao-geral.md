# 01 · Identificação e visão geral

> **Para que serve:** identificar o sistema, a descrição de arquitetura e o mapa da documentação.
> **Quem lê:** todas as frentes.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção)

| Item | Valor |
|---|---|
| Sistema | Órbita Beta (MVP) |
| Descrição de arquitetura | atualizada com a versão 2 do sistema, 06/12/2026 (documentação neutra, ADR-14) |
| Escopo | Ver `../requisitos/01-proposito-e-escopo.md`. |

## Mapa da documentação
| Pasta | Frente | Norma |
|---|---|---|
| `requisitos/` | produto e requisitos | ISO/IEC/IEEE 29148 · ISO/IEC 25010 |
| `design/` | design e experiência | ISO 9241-210 · ISO/IEC 40500 |
| `arquitetura/` | arquitetura e segurança | ISO/IEC/IEEE 42010 |
| `operacao/` | implantação, operação e versões | ISO/IEC 20000-1 |
| `operacao/versoes/` | ficha de cada versão, da v4 em diante: fonte das regras novas | ISO/IEC 20000-1 |
| `usuario/` | usuário e suporte | ISO/IEC/IEEE 26514 |
| `prototipo/` | documentação de teste: ferramentas, arquivos e testes do protótipo | — |
| `glossario.md` | termos de todas as frentes | — |
| `PAINEL.md` | estado e próxima ação | — |

Até a versão 3, os documentos destas pastas estão completos. Da versão 4 em diante, cada versão fica só na sua ficha, em `../operacao/versoes/vN.md` (ADR-19); os documentos das pastas são atualizados no fechamento de ciclo.

Normas e camadas: ADR-09, ADR-12, ADR-14 e ADR-15. Repositório, pastas e arquivos do protótipo: `../prototipo/02-implementacao-tecnica.md`.
