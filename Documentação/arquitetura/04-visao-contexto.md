# 04 · Visão de contexto

> **Para que serve:** mostrar o sistema, as pessoas e o sistema externo com que ele se relaciona.
> **Quem lê:** todas as frentes.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · ponto de vista Contexto

![Figura 3 — Visão lógica](img/visao-logica.svg)

**Figura 3 — Visão lógica (independente de tecnologia).**
Fonte: elaboração própria, 05/12/2026.

## Elementos
| Elemento | Tipo | Papel |
|---|---|---|
| Solicitante | Pessoa | Envia o e-mail com a solicitação. |
| Caixa de solicitações | Sistema externo | Caixa de e-mail que recebe as solicitações. Na produção, dedicada (ADR-02). Acesso: `../requisitos/11-interfaces-externas.md`, I-01. |
| Leitor | Componente do Órbita | Somente leitura. Identifica as solicitações por palavra-chave e as entrega à tela. |
| Tela e capa | Componente do Órbita | Capa (Entrada) e tela Solicitação, no navegador. A Solicitação pede os e-mails ao leitor. |
| Usuário (equipe de atendimento) | Pessoa | Abre a Entrada, vê a solicitação e a responde. |
| Serviço de e-mail do usuário | Sistema externo | Onde o usuário confere e envia a resposta preparada pelo Órbita (versão 2). Acesso: `../requisitos/11-interfaces-externas.md`, I-04. |

## Relações
1. Solicitante → caixa de solicitações: envia o e-mail.
2. Leitor → caixa de solicitações: lê (somente leitura).
3. Tela → leitor: pede os e-mails pelo canal de entrega (I-02).
4. Usuário → tela: abre a capa (Entrada) e vai para a Solicitação.
5. Tela → serviço de e-mail do usuário: abre a escrita da resposta, já preenchida (I-04).
6. Usuário → serviço de e-mail → solicitante: o usuário confere e envia a resposta.

A Figura 3 ainda não mostra o serviço de e-mail do usuário: será atualizada no fechamento da versão 2.
