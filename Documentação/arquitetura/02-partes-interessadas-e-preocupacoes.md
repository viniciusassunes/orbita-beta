# 02 · Partes interessadas e preocupações

> **Para que serve:** ligar cada parte interessada às preocupações que a arquitetura precisa responder.
> **Quem lê:** design e desenvolvimento.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção)

Quem são as partes interessadas: ver `../requisitos/02-stakeholders-e-usuarios.md`.

| ID | Preocupação | Partes interessadas | Respondida em |
|---|---|---|---|
| P-01 | A caixa nunca é alterada? | Dono do projeto, equipe de tecnologia | Visão de componentes (leitor) |
| P-02 | Só sai do leitor o e-mail com palavra-chave? | Dono do projeto, usuário | Visão de fluxo (passo 6) |
| P-03 | Como o e-mail chega até a tela? | Design e desenvolvimento | Visão de contexto, visão de fluxo |
| P-04 | Quais peças existem e o que cada uma faz? | Design e desenvolvimento | Visão de componentes |
| P-05 | O que fica exposto? | Equipe de tecnologia | `11-seguranca-e-privacidade.md`, `09-questoes-em-aberto-e-riscos.md` |
| P-06 | Um teste pode mexer no ambiente real? | Dono do projeto, equipe de tecnologia | Visão de ambientes |
| P-07 | Como pôr no ar, operar e dar suporte? | Operação, suporte | `../operacao/`, `../usuario/` |
| P-08 | Que dados pessoais circulam e como protegê-los? | Equipe de tecnologia, dono do projeto | `11-seguranca-e-privacidade.md` |
| P-09 | Como a resposta chega ao solicitante, e de que conta ela sai? | Dono do projeto, usuário, equipe de tecnologia | Visão de contexto, visão de fluxo (passos 11 a 17), R-10 e R-11 |
