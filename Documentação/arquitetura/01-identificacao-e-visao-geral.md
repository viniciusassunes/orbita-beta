# 01 · Identificação e visão geral

> **Para que serve:** identificar o sistema e a descrição de arquitetura.
> **Quem lê:** devs e designers.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção)

| Item | Valor |
|---|---|
| Sistema | Órbita Beta (MVP) |
| Descrição de arquitetura | versão 1, 05/12/2026 |
| Escopo | Ver `../requisitos/01-proposito-e-escopo.md`. |

## Repositório
Código e documentação no GitHub: `viniciusassunes/orbita-beta` (público), ramo `main`. Itens marcados com * abaixo ficam fora do Git (`.gitignore`); ver `../COMO-RODAR.md`, passo 0.

## Estrutura de pastas
```
.gitignore
Protótipo/
  entrada.html
  solicitacao.html
  apps-script/Codigo.gs
  assets/css/estilo.css
  assets/js/app.js
  assets/js/config.exemplo.js
  assets/js/config.js *
  assets/fonts/monument-extended-light.ttf *
Documentação/
  PAINEL.md
  COMO-RODAR.md
  ARQUIVO-TEMPORARIO.md *
  glossario.md
  requisitos/   (ISO/IEC/IEEE 29148) + img/
  design/       (ISO 9241-210) + img/
  arquitetura/  (ISO/IEC/IEEE 42010) + img/
```
