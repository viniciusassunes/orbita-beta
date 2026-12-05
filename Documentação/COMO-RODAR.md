# Como rodar

## 1 · Pôr o leitor no ar
1. Entre em script.google.com com a conta Gmail de **teste**.
2. Crie um projeto novo e cole todo o conteúdo de `Protótipo/apps-script/Codigo.gs` no editor. Salve.
3. Escolha a função `testar` e clique em Executar. Autorize o acesso de leitura ao Gmail.
4. Confira no registro de execução se os e-mails com palavra-chave aparecem.
5. Clique em Implantar → Nova implantação → tipo **App da web**, com "Executar como: eu" e "Quem pode acessar: qualquer pessoa".
6. Copie o endereço que termina em `/exec`.

Ao mudar o código: Implantar → Gerenciar implantações → editar → **Nova versão**. O endereço continua o mesmo.

## 2 · Apontar a tela para o leitor
Arquivo:
`Protótipo/assets/js/config.js`

Cole o endereço em `leitorUrl`. Se ficar vazio, a tela mostra o exemplo fictício.

## 3 · Abrir a capa e a tela
1. Abra a capa, `Protótipo/entrada.html`, com duplo clique.
2. Clique em Solicitação. Deve aparecer o e-mail de teste mais recente com palavra-chave.

## 4 · Depois da apresentação
Desative a implantação (ver R-01 em `arquitetura/09-questoes-em-aberto-e-riscos.md`).

Estado: o passo a passo completo no Gmail real está pendente (ver R-03).
