# 01 · Propósito e escopo

> **Para que serve:** dizer o que o sistema faz e onde ele termina.
> **Quem lê:** todas as frentes.
> **Referência:** ISO/IEC/IEEE 29148 (só nomes de seção)

## Propósito
Provar que a lógica funciona (MVP): um e-mail chega, é identificado por palavra-chave, pode ser visto numa tela, pode ser respondido por uma pessoa e o solicitante diz se a demanda foi entregue.

## Escopo
1. Uma caixa de solicitações **recebe** o e-mail.
2. O sistema **lê** a caixa, sem alterá-la.
3. O sistema **identifica** o e-mail pela palavra-chave.
4. O usuário **visualiza** o e-mail numa tela.
5. O usuário **responde** a solicitação (tratativa): escreve a resposta na tela e a envia pelo próprio serviço de e-mail, depois de conferir (RF-09, RF-10). Origem: [U] 05/12/2026, versão 2.
6. O solicitante **confirma** a entrega: a resposta leva a pergunta "Sua demanda foi entregue?" com dois links, Sim e Não; o sistema lê a confirmação na caixa e mostra a situação da entrega na tela (RF-12 a RF-14). Origem: [U] 06/12/2026, versão 3.

Esse é o sistema inteiro. O que não está nesta lista está fora do escopo.

Fora do escopo, de forma explícita:
- O sistema responder sozinho, sem uma pessoa avaliar a solicitação.
- O envio da resposta pelo próprio Órbita (incluindo a resposta com botões Sim e Não no lugar dos links): planejado para uma versão posterior à 3 [U] 06/12/2026.
- Listar e registrar as solicitações: planejado para uma etapa própria.

## Visão geral do produto
Uma tela (Solicitação), aberta a partir de uma capa (Entrada), e um leitor somente leitura que entrega à tela os e-mails identificados (ADR-08). Abaixo da solicitação, a tela oferece a resposta rústica: o Órbita prepara a resposta e o serviço de e-mail do usuário a envia (ADR-17). Acima do cartão, a tela mostra a situação da entrega dita pelo solicitante (versão 3). A arquitetura está em `../arquitetura/`.

## Duas camadas de documentação
Esta é a documentação oficial do **Órbita**. Ela é **neutra**: descreve o funcionamento, vale para qualquer lugar e não descreve ferramenta. Neutra não quer dizer sem marca (ADR-14). O que ainda não se sabe aparece como "a definir". Como o protótipo foi feito e testado está em `../prototipo/` (ADR-14).
