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
