# 04 · Visão de contexto

> **Para que serve:** mostrar o sistema, as pessoas e o sistema externo com que ele se relaciona.
> **Quem lê:** devs e designers.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · ponto de vista Contexto (C4 nível 1)

## Visão lógica
![Figura 1 — Visão lógica](img/visao-logica.svg)

**Figura 1 — Visão lógica (independente de tecnologia).**
Fonte: gerado no Gemini, 05/12/2026.

## Visão de contexto do MVP
![Figura 2 — Diagrama de contexto (C4 nível 1)](img/visao-contexto.svg)

**Figura 2 — Diagrama de contexto (C4 nível 1).**
Fonte: gerado no Gemini, 05/12/2026.

## Elementos
| Elemento | Tipo | Papel |
|---|---|---|
| Solicitante | Pessoa | Envia o e-mail com a solicitação (fictício no teste). |
| Caixa Gmail de teste | Sistema externo | Recebe o e-mail. É uma conta pessoal, só para teste. |
| Leitor (Google Apps Script) | Componente do Órbita Beta | Somente leitura. Filtra por palavra-chave e devolve JSON por um link de app da web. |
| Telas no navegador | Componente do Órbita Beta | Capa (Entrada) e tela Solicitação, arquivos HTML locais. A Solicitação chama o leitor. |
| Usuário (Comunicação) | Pessoa | Abre a Entrada e vê a solicitação. |

## Relações
1. Solicitante → Caixa Gmail de teste: envia o e-mail.
2. Leitor → Caixa Gmail de teste: lê (somente leitura).
3. Telas → Leitor: pedem os e-mails (JSONP).
4. Usuário → Telas: abre a capa (Entrada) e vai para a Solicitação.
