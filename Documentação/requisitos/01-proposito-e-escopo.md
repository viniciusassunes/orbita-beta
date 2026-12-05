# 01 · Propósito e escopo

> **Para que serve:** dizer o que o sistema faz e onde ele termina.
> **Quem lê:** devs e designers.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção)

## Propósito
Provar que a lógica funciona (MVP): um e-mail chega, é identificado por palavra-chave e pode ser visto numa tela.

## Escopo
1. Uma caixa de entrada **recebe** o e-mail.
2. O sistema **lê** a caixa.
3. O sistema **identifica** o e-mail pela palavra-chave.
4. O usuário **visualiza** o e-mail numa tela.

Esse é o sistema inteiro. O que não está nesta lista está fora do escopo.

## Visão geral do produto
Duas telas (Entrada e Solicitação) e um leitor em Google Apps Script. A arquitetura está em `../arquitetura/`.
