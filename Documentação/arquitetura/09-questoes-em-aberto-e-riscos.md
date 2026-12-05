# 09 · Questões em aberto e riscos

> **Para que serve:** listar o que ainda não está resolvido e o que pode dar errado.
> **Quem lê:** desenvolvimento, operação e equipe de tecnologia.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · questões em aberto

## Abertos

### R-01 · Canal de entrega sem controle de acesso
No protótipo, o endereço do leitor abre sem login e devolve os e-mails com palavra-chave.
- **Mitigação:** não divulgar o endereço e desativar o leitor depois de cada apresentação (`../operacao/01-implantacao-e-configuracao.md`). Na produção: `11-seguranca-e-privacidade.md`.

### R-02 · Lista vazia libera tudo
Se a lista de palavras-chave ficar vazia, o leitor do protótipo devolve a caixa inteira, até a quantidade máxima por busca.
- **Mitigação:** RN-06 e E03 (recusar a leitura), pendentes no código. Até lá, nunca deixar a lista vazia.

### R-04 · Dados reais na tela
O nome e o endereço reais das contas aparecem na tela Solicitação. Confirmado no teste de 05/12/2026 (`../prototipo/03-testes-realizados.md`).
- **Mitigação:** pendente. Ver `11-seguranca-e-privacidade.md`.

### R-05 · Leitor sem resposta no celular
Na simulação de celular, o leitor não respondeu no tempo máximo, duas vezes (05/12/2026). No computador, respondeu normalmente.
- **Estado:** a confirmar no celular real. Decisão [U] 05/12/2026: fica no backlog (ver PAINEL).

## Fechados

### R-03 · Teste com o leitor real
- **Estado:** fechado em 05/12/2026. A tela Solicitação mostrou o e-mail de teste lido pelo leitor real (RF-04 comprovado em `../requisitos/07-verificacao-e-evidencias.md`).
