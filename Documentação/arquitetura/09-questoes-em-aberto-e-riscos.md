# 09 · Questões em aberto e riscos

> **Para que serve:** listar o que ainda não está resolvido e o que pode dar errado.
> **Quem lê:** devs, designers e equipe de tecnologia.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · questões em aberto


## R-01 · Link do leitor público
O link do app da web abre sem login e devolve os e-mails com palavra-chave.
- **Mitigação:** não divulgar o link e desativar a implantação depois da apresentação.

## R-02 · Lista vazia libera tudo
Se `PALAVRAS_CHAVE` ficar vazia, o leitor devolve a caixa de entrada inteira (até 20 conversas).
- **Mitigação:** nunca deixar a lista vazia.

## R-03 · Teste no Gmail real em aberto
- **Estado:** fechado em 05/12/2026. A tela Solicitação mostrou o e-mail de teste lido pelo leitor real (RF-04 comprovado em `../requisitos/07-verificacao-e-evidencias.md`).

## R-04 · Dados reais na tela
O nome e o endereço reais das contas aparecem na tela Solicitação. Confirmado no teste de 05/12/2026: o remetente e o destinatário da caixa de teste apareceram com nome e endereço reais.
- **Mitigação:** pendente.

## R-05 · Leitor sem resposta no celular
Na simulação de celular do navegador, o leitor não respondeu em 20 s duas vezes (05/12/2026). No computador, respondeu normalmente.
- **Estado:** a confirmar no celular real. Decisão [U] 05/12/2026: o dono do projeto testa no aparelho dele antes de qualquer investigação.
