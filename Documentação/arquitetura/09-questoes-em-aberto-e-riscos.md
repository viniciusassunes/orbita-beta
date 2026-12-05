# 09 · Questões em aberto e riscos

> **Para que serve:** listar o que ainda não está resolvido e o que pode dar errado.
> **Quem lê:** desenvolvimento, operação e equipe de tecnologia.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · questões em aberto

## Abertos

### R-01 · Canal de entrega sem controle de acesso
No protótipo, o endereço do leitor abre sem login e devolve os e-mails com palavra-chave.
- **Mitigação:** não divulgar o endereço e desativar o leitor depois de cada apresentação (`../operacao/01-implantacao-e-configuracao.md`). Na produção: `11-seguranca-e-privacidade.md`.

### R-04 · Dados reais na tela
O nome e o endereço reais das contas aparecem na tela Solicitação. Confirmado no teste de 05/12/2026 (`../prototipo/03-testes-realizados.md`).
- **Mitigação:** pendente. Ver `11-seguranca-e-privacidade.md`.

### R-05 · Leitor sem resposta no celular
Na simulação de celular, o leitor não respondeu no tempo máximo, duas vezes (05/12/2026). No computador, respondeu normalmente.
- **Estado:** a confirmar no celular real. Decisão [U] 05/12/2026: fica no backlog (ver PAINEL).

### R-06 · E-mail com palavra-chave fora da leitura
O leitor lê só até a quantidade máxima de conversas por busca e só depois filtra pela palavra-chave. Se chegarem mais conversas sem palavra-chave do que esse limite, um e-mail com palavra-chave mais antigo não aparece.
- **Mitigação:** pendente. Proposta [IA]: filtrar já na leitura da caixa, antes do limite (a definir no ambiente real).

### R-07 · "Mais recente" segue a conversa
A ordem é pela última atividade da conversa, mas a tela mostra a primeira mensagem dela. Uma resposta num e-mail antigo faz esse e-mail antigo aparecer como o mais recente (RN-04).
- **Mitigação:** pendente. Proposta [IA]: decidir se "mais recente" vale pela conversa ou pela mensagem.

## Fechados

### R-02 · Lista vazia libera tudo
- **Estado:** fechado em 05/12/2026. Lista vazia agora faz o leitor recusar a leitura (RN-06, E03), comprovado no teste T-06 (`../prototipo/03-testes-realizados.md`).

### R-03 · Teste com o leitor real
- **Estado:** fechado em 05/12/2026. A tela Solicitação mostrou o e-mail de teste lido pelo leitor real (RF-04 comprovado em `../requisitos/07-verificacao-e-evidencias.md`).
