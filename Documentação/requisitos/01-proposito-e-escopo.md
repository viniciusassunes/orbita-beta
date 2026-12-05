# 01 · Propósito e escopo

> **Para que serve:** dizer o que o sistema faz e onde ele termina.
> **Quem lê:** todas as frentes.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção)

## Propósito
Provar que a lógica funciona (MVP): um e-mail chega, é identificado por palavra-chave e pode ser visto numa tela.

## Escopo
1. Uma caixa de solicitações **recebe** o e-mail.
2. O sistema **lê** a caixa, sem alterá-la.
3. O sistema **identifica** o e-mail pela palavra-chave.
4. O usuário **visualiza** o e-mail numa tela.

Esse é o sistema inteiro. O que não está nesta lista está fora do escopo.

## Visão geral do produto
Uma tela (Solicitação), aberta a partir de uma capa (Entrada), e um leitor somente leitura que entrega à tela os e-mails identificados (ADR-08). A arquitetura está em `../arquitetura/`.

## Duas camadas de documentação
Esta é a documentação oficial do **Órbita**. Ela é **neutra**: descreve o funcionamento, vale para qualquer lugar e não descreve ferramenta. Neutra não quer dizer sem marca (ADR-14). O que ainda não se sabe aparece como "a definir". Como o protótipo foi feito e testado está em `../prototipo/` (ADR-14).
