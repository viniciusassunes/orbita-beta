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
Conflito: o PAINEL dizia que o leitor novo não tinha sido testado no Gmail real, mas as instruções do projeto dizem que a tela Solicitação já mostrou o e-mail de teste.
- **Estado:** pendente, aguarda a confirmação dele.

## R-04 · Dados reais na tela
O nome e o endereço reais das contas aparecem na tela Solicitação.
- **Mitigação:** pendente.
