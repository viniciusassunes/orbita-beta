# 08 · Decisões e justificativas

> **Para que serve:** registrar as decisões de arquitetura e por que foram tomadas.
> **Quem lê:** todas as frentes.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · decisões no formato ADR curto

Formato: contexto → decisão → consequência. Origem: [U] decisão do dono do projeto, [IA>U] proposta da IA aceita pelo dono do projeto.

## ADR-01 · Princípio de construção [U]
Data: até 04/12/2026.
- **Decisão:** ir do simples ao complexo, em peças que se encaixam, sem desfazer o que já funciona. Nada de lixo nem rascunho antigo.
- **Consequência:** só entra algo novo quando o dono do projeto mandar; o que sobra é proposto para remoção.

## ADR-02 · Versão real com caixa dedicada [U]
Data: até 04/12/2026.
- **Decisão:** na prática, uma caixa dedicada só a solicitações recebe os e-mails em cópia.
- **Consequência:** a segurança fica fora do MVP. Se for para a prática, será institucional, definida pela equipe de tecnologia.

## ADR-03 · Caixa de teste [U]
Data: até 04/12/2026.
- **Decisão:** usar uma caixa de e-mail pessoal, nunca a caixa de trabalho. Camada: protótipo (ver `../prototipo/01-correspondencia.md`).
- **Consequência:** os e-mails de teste são fictícios (example.com).

## ADR-04 · Palavras-chave [U]
Data: até 04/12/2026.
- **Decisão:** usar uma lista editável de palavras-chave, na configuração de cada ambiente, fora do código (RN-02, `../requisitos/03-regras-de-negocio.md`). Os valores do protótipo estão em `../prototipo/01-correspondencia.md`.
- **Atualização (05/12/2026):** a lista saiu do código do leitor e foi para a configuração (ADR-10). Os valores iniciais, tirados do e-mail de exemplo, foram trocados por palavras que batem com o e-mail de teste.
- **Consequência:** só passam e-mails com essas palavras no assunto ou no corpo.

## ADR-05 · Escrita sanitizada [U]
Data: até 04/12/2026.
- **Decisão:** escrita sempre técnica e sanitizada, nunca a fala literal.
- **Consequência:** a documentação usa só papéis, sem nomes reais.

## ADR-06 · Convenção de código [IA>U]
Data: 05/12/2026.
- **Decisão:** todo o código segue uma convenção única e escrita: nomes, organização de arquivos, separação entre configuração e lógica, e valores visuais centralizados em um só lugar. A convenção concreta depende da implementação e fica fora da documentação neutra.
- **Consequência:** a convenção do protótipo ("como foi feito") está em `../prototipo/02-implementacao-tecnica.md`, seção "Convenção de código". Seguir a convenção faz parte do critério de pronto (ADR-11).
- **Atualização (05/12/2026):** o texto com ferramentas e regras concretas saiu daqui e foi para `prototipo/` (ADR-14).

## ADR-07 · Documentação em três normas clássicas [IA>U]
Data: 05/12/2026.
- **Decisão:** requisitos na ISO/IEC/IEEE 29148 (com catálogo de regras de negócio à parte), design na ISO 9241-210 com Atomic Design, e arquitetura na ISO/IEC/IEEE 42010 no lugar do arc42. Estrutura completa desde já. Glossário único em `Documentação/glossario.md`.
- **Consequência:** requisito só em `requisitos/`; arquitetura e design apontam para lá. O que não existe fica "pendente". Substitui a decisão anterior de usar arc42 enxuto (05/12/2026).

## ADR-08 · Uma tela só; a Entrada é capa [U]
Data: 05/12/2026.
- **Decisão:** o sistema tem uma única tela, a Solicitação. A Entrada é capa e não conta como tela do sistema.
- **Consequência:** requisitos, design e arquitetura falam em "uma tela e uma capa". O código não mudou.

## ADR-09 · Só normas ISO [U]
Data: 05/12/2026.
- **Decisão:** a documentação usa como base apenas a ISO/IEC/IEEE 29148 (requisitos), a ISO 9241-210 (design) e a ISO/IEC/IEEE 42010 (arquitetura).
- **Consequência:** saem como referência o Atomic Design, o estilo Wiegers e o C4. As figuras continuam, sem citar o C4. Substitui essa parte do ADR-07.

## ADR-10 · Ambientes e configuração [IA>U]
Data: 05/12/2026.
- **Decisão:** documentar três ambientes (local, teste e real) e a regra de que tudo o que muda entre eles é configuração, nunca código.
- **Consequência:** só o local e o teste existem; o real fica pendente. Tirar as palavras-chave do código ficou no backlog, porque exigia reimplantar o leitor. Feito em 05/12/2026 (T-02b); os limites continuam no código. Ver `10-visao-ambientes.md`.

## ADR-11 · Critério de pronto [IA>U]
Data: 05/12/2026.
- **Decisão:** uma lista fixa de 7 itens define quando uma peça está pronta. Ela vale para as peças do sistema e também para a documentação. A lista está em `../requisitos/07-verificacao-e-evidencias.md`.
- **Consequência:** "pronto" deixa de ser opinião. Na documentação, a prova é a ligação com o que existe.

## ADR-12 · Acessibilidade como piso, equidade como meta [U]
Data: 05/12/2026.
- **Decisão:** adotar a ISO/IEC 40500 (WCAG 2.0), nível AA, como mínimo, e buscar a equidade: resultado equivalente para pessoas com diferentes capacidades, contextos e recursos. A referência de acessibilidade foi proposta pela IA e aceita pelo dono do projeto [IA>U].
- **Consequência:** novos RNF-09 a RNF-14, todos pendentes até verificação, menos o que já existe no código. O princípio está em `../design/01-contexto-de-uso.md`. A ISO/IEC 40500 se soma às três normas do ADR-09.

## ADR-13 · Nada deixa de ser criado por falta de insumo [U]
Data: 05/12/2026.
- **Decisão:** toda parte prevista é criada e documentada, mesmo sem dados. Onde falta dado, escreve-se "sem insumo" e diz-se o que falta.
- **Consequência:** a estrutura fica completa desde já. "Sem insumo" quer dizer que falta dado para preencher; "pendente" quer dizer que falta fazer ou provar.

## ADR-14 · Documentação neutra e documentação de teste [IA>U]
Data: 05/12/2026.
- **Contexto:** o sistema ainda é protótipo. Não se sabe como será a integração com a caixa institucional nem os limites dela.
- **Decisão:** a documentação principal (`requisitos/`, `design/`, `arquitetura/` e, desde o ADR-15, `operacao/` e `usuario/`) é **neutra**: documentação padrão de sistema, aplicável em qualquer lugar, sem citar ferramenta. O que ainda não se sabe fica descrito de forma neutra, como "a definir". O que é do protótipo (ferramentas, arquivos, valores de teste e testes feitos) fica só em `prototipo/`, ligado por uma tabela de correspondência (`prototipo/01-correspondencia.md`).
- **Esclarecimento [U] 05/12/2026:** neutra não quer dizer sem marca. É a documentação oficial do **Órbita**, e a marca Órbita está sempre presente. Neutra quer dizer que ela descreve o **funcionamento** e pode ser aplicada em qualquer lugar; nunca descreve ferramenta nem particularidade do ambiente (qual servidor de e-mail, qual conta, qual caixa). Essas particularidades ficam registradas só em `prototipo/`.
- **Consequência:** na ida à produção, a pasta `prototipo/` é trocada pela implementação real e as duas camadas viram uma só. Feito em 05/12/2026: documentos neutros sem ferramenta e versões neutras das figuras de componentes, fluxo e ambientes.

## ADR-15 · Documentação completa para todas as frentes [IA>U]
Data: 05/12/2026.
- **Contexto:** o sistema é pequeno, mas a documentação precisa servir a todas as frentes de implantação, como a de um sistema de gestão de demandas de grande porte.
- **Decisão:** somar às normas do ADR-09 e do ADR-12 a ISO/IEC 25010 (características de qualidade dos RNF), a ISO/IEC 20000-1 (operação, em `operacao/`) e a ISO/IEC/IEEE 26514 (documentação do usuário, em `usuario/`). Criar também o catálogo de erros, as interfaces externas, o conteúdo e mensagens e a visão de segurança e privacidade.
- **Consequência:** cada frente tem seu documento, curto. Onde falta dado, o documento existe e diz "sem insumo" e por quê (ADR-13).

## ADR-16 · Protótipo beta testado só no computador [U]
Data: 05/12/2026.
- **Decisão:** nesta fase, só se testa o funcionamento, no computador. Celular, comportamento e visual ficam fora do protótipo beta.
- **Consequência:** saem o R-05, o teste T-05 e o RNF-07 (telas pequenas). Os números não são reaproveitados.

## ADR-17 · Tratativa rústica: o Órbita prepara, o usuário envia [U]
Data: 05/12/2026.
- **Contexto:** o próximo passo do sistema de demandas é responder a solicitação. O ideal é o Órbita enviar direto da caixa de solicitações; isso exige permissão de envio no leitor. O dono do projeto quer mostrar os dois caminhos.
- **Decisão:** em duas etapas. **Versão 2 (rústica):** abaixo da solicitação, um botão abre uma caixa de texto; "Responder via e-mail" abre o serviço de e-mail do usuário com a resposta preenchida (RN-08), e o usuário confere e envia. O leitor não muda e continua somente leitura (RN-03). **Versão 3:** envio direto pelo Órbita, a partir da caixa de solicitações.
- **Esclarecimento [U]:** isso não é a ideia descartada de "o sistema tratar o e-mail e devolver em outro e-mail" sozinho. Aqui uma pessoa avalia e responde; é a etapa de tratativa. As permissões do protótipo são do dono do projeto; se o sistema for institucionalizado, a equipe de tecnologia define o envio e a segurança (ADR-02).
- **Consequência:** novos RF-09, RF-10, RN-07, RN-08, E05, E06, I-04 e a configuração da conta que responde. Riscos R-10 a R-13. Listar e registrar as solicitações ficam para uma etapa própria.
- **Atualização [U] 06/12/2026:** a meta final continua o Órbita enviar e confirmar direto. Mas, na linha rústica, onde a única ferramenta é o e-mail, a **versão 3** passa a ser a **confirmação do remetente por e-mail** ("Sua demanda foi entregue? sim/não"). O envio direto pelo Órbita vai para uma versão posterior. Também entrou na versão 2 o "Marcar como respondida", só visual (RF-11, RN-09). A versão 2 fechou com a espinha dorsal comprovada de ponta a ponta (T-19).

## ADR-18 · Confirmação de entrega lida da caixa, sem registro [IA>U]
Data: 06/12/2026.
- **Contexto:** na linha rústica, o e-mail é a única ferramenta. O dono do projeto quer que a informação também volte do solicitante para o sistema ("Sua demanda foi entregue? sim/não") [U].
- **Decisão:** a resposta leva dois links, Sim e Não, que abrem uma confirmação pronta para a caixa de solicitações. O assunto tem formato fixo, com o código da solicitação (RN-12). O leitor, ainda somente leitura, separa as confirmações das solicitações (RN-10) e liga cada uma à sua solicitação pelo código e pelo remetente; vale a mais recente (RN-11). A tela mostra a situação numa faixa acima do cartão (RF-14). Nada é gravado: tudo é lido da caixa a cada busca.
- **Alternativas descartadas:** ligar pelo assunto (dois pedidos podem ter o mesmo assunto); aceitar confirmação de qualquer remetente (qualquer pessoa poderia validar); encurtador de links externo (os dados passariam por terceiro) [U].
- **Consequência:** novos RF-12 a RF-14, RN-10 a RN-12, UC-03, I-01.9, I-01.10, I-04.6, I-04.7 e riscos R-14 a R-16. Links longos aceitos nesta versão ("a intenção agora é ser funcional") [U] 06/12/2026. Resposta com botões Sim e Não fica para quando o Órbita enviar a resposta (ADR-17).

## ADR-19 · Documentação enxuta por versão [U]
Data: 06/12/2026.
- **Contexto:** atualizar os ~30 documentos e todas as figuras a cada versão levou tempo demais (a da versão 3, ~23 min só de texto). O dono do projeto quer montar o sistema peça por peça (princípio Lego), com registro simples, rápido e compreensível para qualquer pessoa [U].
- **Decisão:** a partir da versão 4, cada versão registra só: (1) o PAINEL; (2) uma ficha da versão, a partir do modelo `../operacao/04-modelo-ficha-de-versao.md`; (3) no mínimo um diagrama só daquela versão, o menor possível. O tipo de diagrama é livre: escolhe-se o que melhor mostra a informação daquela versão. A regra é de sentido: a leitura do diagrama conta a história inteira, com entrada, processamento e saída (começo, meio e fim), sem precisar de faixas, ordem fixa ou rótulos com esses nomes [U] 06/12/2026. O que a versão acrescenta fica em destaque (azul-escuro e azul-médio); o que já existia aparece em cinza (#7F8790), só como contexto. Assim os diagramas encaixam uns nos outros como peças de Lego, e nenhum fica solto. Os documentos completos (requisitos, design, arquitetura, usuário), as demais figuras e o Diário são atualizados só no fechamento de um ciclo, não a cada versão.
- **Alternativas descartadas:** manter a atualização completa a cada versão (lenta, com retrabalho); não documentar até o fim do ciclo (perde o que foi provado).
- **Consequência:** atualiza o ADR-15 (documentação completa continua sendo a meta, mas por ciclo). As fichas ficam em `../operacao/versoes/` e os diagramas de versão em `../operacao/versoes/img/`. IDs (RF, RN, R, T) continuam únicos e são criados na ficha; no fechamento do ciclo, passam aos catálogos.

## ADR-20 · Texto autoexplicativo e funcional [U]
Data: 09/12/2026.
- **Contexto:** textos de tela, de e-mail e de teste que não diziam o próprio destino geraram dúvida nos testes (ex.: texto colado sem dizer o que provava).
- **Decisão:** mensagens (avisos e estados da tela, e-mails do sistema, cartões de passo) e textos de teste dizem sozinhos o que é, o que faz e o que se espera; texto sem destino é proibido. Rótulos, botões e títulos seguem a regra só quando houver risco de erro ou dúvida; o que já é claro fica curto [U] 09/12/2026. Texto de teste segue `TESTE <ID> · <o que faz> · Espera: <o que deve acontecer>`. Regra de conteúdo em `../design/07-conteudo-e-mensagens.md`.
- **Alternativas descartadas:** textos livres por tela (cada um escrito de um jeito).
- **Consequência:** os textos atuais que não cumprem viram lista de sugestões; cada troca depende de aceite do dono do projeto e nunca bloqueia teste nem versão. Os passos de teste ganham Ação e Esperado (`../prototipo/04-como-rodar.md`).
