# 08 · Decisões e justificativas

> **Para que serve:** registrar as decisões de arquitetura e por que foram tomadas.
> **Quem lê:** devs e designers.
> **Referência:** ISO/IEC/IEEE 42010 (só nomes de seção) · decisões no formato ADR curto

Formato: contexto → decisão → consequência. Origem: [U] decisão dele, [IA>U] proposta aceita por ele.

## ADR-01 · Princípio de construção [U]
Data: até 04/12/2026.
- **Decisão:** ir do simples ao complexo, em peças que se encaixam, sem desfazer o que já funciona. Nada de lixo nem rascunho antigo.
- **Consequência:** só entra algo novo quando ele mandar; o que sobra é proposto para remoção.

## ADR-02 · Versão real com caixa dedicada [U]
Data: até 04/12/2026.
- **Decisão:** na prática, uma caixa dedicada só a solicitações recebe os e-mails em cópia.
- **Consequência:** a segurança fica fora do MVP. Se for para a prática, será institucional, definida pela equipe de tecnologia.

## ADR-03 · Caixa de teste [U]
Data: até 04/12/2026.
- **Decisão:** usar um Gmail pessoal, nunca a caixa de trabalho.
- **Consequência:** os e-mails de teste são fictícios (example.com).

## ADR-04 · Palavras-chave [U]
Data: até 04/12/2026.
- **Decisão:** usar as palavras-chave tiradas do e-mail de exemplo, numa lista editável no `Codigo.gs`. A lista vigente está em RN-02 (`../requisitos/03-regras-de-negocio.md`).
- **Consequência:** só passam e-mails com essas palavras no assunto ou no corpo.

## ADR-05 · Escrita sanitizada [U]
Data: até 04/12/2026.
- **Decisão:** escrita sempre técnica e sanitizada, nunca a fala literal.
- **Consequência:** a documentação usa só papéis, sem nomes reais.

## ADR-06 · Convenção de código [IA>U]
Data: 05/12/2026.
- **Decisão:** sem frameworks nem bibliotecas. CSS num `estilo.css` único, com classes BEM, cores, fontes e espaços só em variáveis em português no `:root`, e seções base, componentes e telas. JS com const/let e funções curtas em português; `config.js` só configuração e `app.js` só lógica. Nomes de arquivo e pasta em minúsculo, sem acento, com hífen.
- **Consequência:** `Codigo.gs` foi para `apps-script/`. Pendente: `Codigo.gs` ainda usa `var`, e as pastas e arquivos antigos ainda não seguem a regra de nomes.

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
- **Consequência:** só o local e o teste existem; o real fica pendente. Tirar as palavras-chave do código fica no backlog, porque exige reimplantar o leitor. Ver `10-visao-ambientes.md`.

## ADR-11 · Critério de pronto [IA>U]
Data: 05/12/2026.
- **Decisão:** uma lista fixa de 7 itens define quando uma peça está pronta. Ela vale para as peças do sistema e também para a documentação. A lista está em `../requisitos/07-verificacao-e-evidencias.md`.
- **Consequência:** "pronto" deixa de ser opinião. Na documentação, a prova é a ligação com o que existe.

## ADR-12 · Acessibilidade como piso, equidade como meta [U]
Data: 05/12/2026.
- **Decisão:** adotar a ISO/IEC 40500 (WCAG 2.0), nível AA, como mínimo, e buscar a equidade: resultado equivalente para pessoas com diferentes capacidades, contextos e recursos. A referência de acessibilidade foi proposta pela IA e aceita por ele [IA>U].
- **Consequência:** novos RNF-09 a RNF-14, todos pendentes até verificação, menos o que já existe no código. O princípio está em `../design/01-contexto-de-uso.md`. A ISO/IEC 40500 se soma às três normas do ADR-09.

## ADR-13 · Nada deixa de ser criado por falta de insumo [U]
Data: 05/12/2026.
- **Decisão:** toda parte prevista é criada e documentada, mesmo sem dados. Onde falta dado, escreve-se "sem insumo" e diz-se o que falta.
- **Consequência:** a estrutura fica completa desde já. "Sem insumo" quer dizer que falta dado para preencher; "pendente" quer dizer que falta fazer ou provar.

## ADR-14 · Documentação neutra e documentação de teste [IA>U]
Data: 05/12/2026.
- **Contexto:** o sistema ainda é protótipo. Não se sabe como será a integração com a caixa institucional nem os limites dela.
- **Decisão:** a documentação principal (`requisitos/`, `design/`, `arquitetura/`) é **neutra**: documentação padrão de sistema, aplicável em qualquer lugar, sem citar ferramenta ou marca. O que ainda não se sabe fica descrito de forma neutra, como "a definir". O que é do protótipo (ferramentas, arquivos, valores de teste e testes feitos) fica só em `prototipo/`, ligado por uma tabela de correspondência (`prototipo/01-correspondencia.md`).
- **Consequência:** na ida à produção, a pasta `prototipo/` é trocada pela implementação real e as duas camadas viram uma só. Pendente: tirar as ferramentas dos documentos neutros e gerar versões neutras das Figuras 2, 3, 4 e 6.
