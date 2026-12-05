# 05 · Requisitos não funcionais

> **Para que serve:** listar qualidades e restrições que o sistema precisa respeitar.
> **Quem lê:** devs e designers.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção)

| ID | Requisito | Tipo | Referência |
|---|---|---|---|
| RNF-01 | HTML, CSS e JavaScript puros, sem framework nem biblioteca. | restrição | ADR-06 |
| RNF-02 | O texto do e-mail entra na tela como texto, nunca como HTML. | segurança | — |
| RNF-03 | A capa e a tela abrem por duplo clique, como arquivos locais, sem servidor. | implantação | — |
| RNF-04 | O leitor responde em até 20 s; depois disso, a tela mostra erro. | desempenho | RF-06 |
| RNF-05 | A caixa de teste é um Gmail pessoal com e-mails fictícios. | restrição | ADR-03 |
| RNF-06 | Segurança fora do MVP. | restrição | ADR-02 |
| RNF-07 | Leitura confortável em telas de até 600 px de largura. | usabilidade | — |
| RNF-08 | Escrita técnica e sanitizada, sem nomes reais. | restrição | ADR-05 |
| RNF-09 | A capa e a tela atendem a ISO/IEC 40500 (WCAG 2.0), nível AA, como piso mínimo. | acessibilidade | ADR-12 |
| RNF-10 | Contraste de pelo menos 4,5:1 no texto normal e 3:1 no texto grande. | acessibilidade | ISO/IEC 40500, 1.4.3 |
| RNF-11 | Tudo funciona só pelo teclado, com foco sempre visível. | acessibilidade | ISO/IEC 40500, 2.1.1 e 2.4.7 |
| RNF-12 | Leitor de tela: o logo tem nome acessível, e o carregamento e os erros são anunciados. | acessibilidade | ISO/IEC 40500, 1.1.1 e 4.1.2 |
| RNF-13 | Com zoom de 200%, nada some e tudo continua funcionando. | acessibilidade | ISO/IEC 40500, 1.4.4 |
| RNF-14 | O idioma da página é declarado (pt-BR). | acessibilidade | ISO/IEC 40500, 3.1.1 |
