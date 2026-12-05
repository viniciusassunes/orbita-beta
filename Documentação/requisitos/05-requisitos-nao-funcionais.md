# 05 · Requisitos não funcionais

> **Para que serve:** listar qualidades e restrições que o sistema precisa respeitar.
> **Quem lê:** desenvolvimento, design, operação e equipe de tecnologia.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção) · características de qualidade da ISO/IEC 25010 (ADR-15)

| ID | Requisito | Característica (ISO/IEC 25010) | Referência |
|---|---|---|---|
| RNF-02 | O texto do e-mail entra na tela como texto, nunca como código de página. | segurança | — |
| RNF-04 | O leitor responde dentro do tempo máximo de espera, definido na configuração do ambiente; depois disso, a tela mostra erro. | eficiência de desempenho | RF-06, E01 |
| RNF-06 | Segurança fora do MVP. Na produção, é definida pela equipe de tecnologia. | restrição | ADR-02, `../arquitetura/11-seguranca-e-privacidade.md` |
| RNF-07 | Leitura confortável em telas de até 600 px de largura. | capacidade de interação | — |
| RNF-08 | Escrita técnica e sanitizada, sem nomes reais. | restrição | ADR-05 |
| RNF-09 | A capa e a tela atendem a ISO/IEC 40500 (WCAG 2.0), nível AA, como piso mínimo. | capacidade de interação (acessibilidade) | ADR-12 |
| RNF-10 | Contraste de pelo menos 4,5:1 no texto normal e 3:1 no texto grande. | capacidade de interação (acessibilidade) | ISO/IEC 40500, 1.4.3 |
| RNF-11 | Tudo funciona só pelo teclado, com foco sempre visível. | capacidade de interação (acessibilidade) | ISO/IEC 40500, 2.1.1 e 2.4.7 |
| RNF-12 | Leitor de tela: o logo tem nome acessível, e o carregamento e os erros são anunciados. | capacidade de interação (acessibilidade) | ISO/IEC 40500, 1.1.1 e 4.1.2 |
| RNF-13 | Com zoom de 200%, nada some e tudo continua funcionando. | capacidade de interação (acessibilidade) | ISO/IEC 40500, 1.4.4 |
| RNF-14 | O idioma da página é declarado (pt-BR). | capacidade de interação (acessibilidade) | ISO/IEC 40500, 3.1.1 |
| RNF-15 | Tudo o que muda de um ambiente para outro é configuração, nunca código. | flexibilidade | ADR-10 |

RNF-01, RNF-03 e RNF-05 eram restrições só do protótipo e foram para `../prototipo/01-correspondencia.md` (ADR-14). Os números não são reaproveitados.
