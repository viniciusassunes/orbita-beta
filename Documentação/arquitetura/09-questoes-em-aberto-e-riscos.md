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

### R-08 · A busca da caixa acha só palavras inteiras
Desde a versão 1, o leitor pede à caixa só as conversas com palavra-chave e depois confirma a RN-01 na mensagem original. A busca da caixa acha palavras inteiras: a palavra-chave dentro de outra palavra (ex.: "alinhamento" dentro de "desalinhamento") passa na RN-01, mas a busca da caixa pode não trazer, e então o e-mail não aparece. Nunca entra e-mail sem palavra-chave: a confirmação final segue a RN-01.
- Acentos: sem risco no protótipo. A busca da caixa de teste ignora acentos (T-09, 05/12/2026).
- **Mitigação:** pendente. Regras de busca da caixa institucional: a definir no ambiente real.

### R-09 · Limite de quantidade antes da ordem cronológica
A caixa devolve as conversas pela última atividade (inclui respostas), e a quantidade máxima por busca corta essa lista antes da ordenação da RN-04. Só acontece se houver mais conversas com palavra-chave do que o limite: uma conversa com mensagem original mais nova pode ficar de fora, atrás de conversas mais antigas que receberam resposta.
- **Mitigação:** pendente. Proposta [IA]: aceitar no protótipo (caixa de teste com poucos e-mails); no ambiente real, a definir junto com os limites da caixa institucional.

## Fechados

### R-06 · E-mail com palavra-chave fora da leitura
- **Estado:** fechado no código da versão 1 (05/12/2026): o leitor pede à caixa só as conversas com palavra-chave, e o limite de quantidade passa a valer depois desse filtro (RF-01). Comprovado no T-08 (05/12/2026). Limitação que sobra: R-08.

### R-07 · "Mais recente" segue a conversa
- **Estado:** fechado no código da versão 1 (05/12/2026): "mais recente" passou a ter definição exata na RN-04 (maior data e hora da mensagem original), e o leitor ordena por ela. Comprovado no T-07 (05/12/2026). Limitação que sobra: R-09.

### R-05 · Fora do escopo
- **Estado:** retirado em 05/12/2026: teste em celular fora do protótipo beta (ADR-16).

### R-02 · Lista vazia libera tudo
- **Estado:** fechado em 05/12/2026. Lista vazia agora faz o leitor recusar a leitura (RN-06, E03), comprovado no teste T-06 (`../prototipo/03-testes-realizados.md`).

### R-03 · Teste com o leitor real
- **Estado:** fechado em 05/12/2026. A tela Solicitação mostrou o e-mail de teste lido pelo leitor real (RF-04 comprovado em `../requisitos/07-verificacao-e-evidencias.md`).
