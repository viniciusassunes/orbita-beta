# 11 · Segurança e privacidade

> **Para que serve:** dizer que dados circulam, o que já protege e o que a produção precisa definir.
> **Quem lê:** equipe de tecnologia, desenvolvimento e operação.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · preocupações P-05 e P-08

Segurança está fora do MVP (RNF-06). Na produção, será institucional e definida pela equipe de tecnologia (ADR-02). Este documento existe para que essa equipe saiba de onde partir.

## Dados que circulam
| Dado | Pessoal? | Onde aparece |
|---|---|---|
| Nome e endereço do remetente | sim | tela Solicitação (R-04) |
| Endereço do destinatário | sim | tela Solicitação |
| Assunto e corpo | pode conter | tela Solicitação |

## O que já protege
| Medida | Onde |
|---|---|
| O leitor só lê; nunca altera a caixa. | RN-03 |
| Só sai do leitor o e-mail com palavra-chave. | RN-05 |
| O texto do e-mail nunca vira código de página. | RNF-02 |
| O endereço do leitor fica fora do repositório. | ADR-10 |
| Testes só com e-mails fictícios, numa caixa que não é a de trabalho. | ADR-03 |

## A definir na produção
Sem insumo: segurança fora do MVP e ainda não há equipe de tecnologia envolvida (ADR-02).

| Tema | Pergunta para a equipe de tecnologia |
|---|---|
| Acesso à caixa | Como o leitor se autentica na caixa institucional? (I-01) |
| Acesso ao canal de entrega | Quem pode pedir os e-mails ao leitor? (I-02, R-01) |
| Acesso à tela | Quem pode abrir a Solicitação? |
| Retenção | O sistema guarda algo? Hoje, nada é gravado. |
| Proteção de dados | Que regras da legislação de proteção de dados aplicável valem para nome, endereço e corpo? (R-04) |
| Registro de acesso | É preciso registrar quem viu o quê? |
