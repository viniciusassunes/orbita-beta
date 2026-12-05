# 03 · Regras de negócio

> **Para que serve:** catálogo das regras que valem independentemente de tela ou código.
> **Quem lê:** devs e designers.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção) · regras de negócio em catálogo próprio, separado dos requisitos

| ID | Regra | Origem |
|---|---|---|
| RN-01 | Um e-mail só é identificado se o assunto ou o corpo tiver alguma palavra-chave, sem diferenciar maiúsculas e acentos. | [U] |
| RN-02 | Palavras-chave vigentes: "Encontro XYZ" e "Documento XYZ". A lista é editável. | [U] (ADR-04) |
| RN-03 | O sistema nunca altera a caixa: não apaga, não move, não marca como lido e não envia nada. | [U] |
| RN-04 | A tela Solicitação mostra só a última solicitação: quando há mais de um e-mail identificado, aparece o mais recente. | [U] 05/12/2026 |
| RN-05 | E-mail sem palavra-chave não sai do Google. | [U] |
