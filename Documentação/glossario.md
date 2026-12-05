# Glossário

> **Para que serve:** definir os termos usados em toda a documentação (único glossário).
> **Quem lê:** todas as frentes.
> **Referência:** —

| Termo | Significado |
|---|---|
| Solicitação | Pedido feito à Comunicação por e-mail. Também é o nome da única tela do sistema, que o mostra. |
| Entrada | Capa do sistema, com o atalho para a Solicitação. Não é tela do sistema (ADR-08). |
| Leitor | Componente somente leitura que lê a caixa de solicitações, filtra por palavra-chave e entrega o resultado à tela. |
| Caixa de solicitações | Caixa de entrada de e-mail que recebe as solicitações. Na produção, é uma caixa dedicada (ADR-02). |
| Canal de entrega | Caminho por onde a tela pede e recebe os e-mails do leitor (I-02). |
| Configuração do ambiente | Valores que mudam de um ambiente para outro (endereço do leitor, palavras-chave, limites), fora do código (ADR-10). |
| Palavra-chave | Termo que precisa estar no assunto ou no corpo para o e-mail passar pelo leitor. |
| Caixa de teste | Caixa de e-mail pessoal usada só para testes, nunca a de trabalho (ADR-03). |
| Modo exemplo | Funcionamento da tela sem leitor configurado: ela mostra um e-mail fictício (RF-07). |
| Buscar solicitação | Botão da tela Solicitação que lê a caixa de novo sem recarregar a página (RF-08). |
| Teste de leitura | Teste do RF-08: apagar o e-mail na caixa e buscar de novo; ele precisa sumir da tela. |
| Critério de pronto | Lista de 7 itens que uma peça precisa cumprir para contar como pronta (ADR-11). |
| MVP | Versão mínima, feita para provar que a lógica funciona. |
| Acessibilidade | Capacidade de pessoas com deficiência usarem o sistema. Piso: ISO/IEC 40500 nível AA (ADR-12). |
| Equidade | Meta de design: resultado equivalente para pessoas com diferentes capacidades, contextos e recursos, e não só acesso (ADR-12). |
| ISO/IEC 40500 | Norma internacional idêntica à WCAG 2.0, com as regras de acessibilidade para conteúdo web. |
| Sem insumo | Marca de um campo ou seção que já existe mas ainda não tem dado para ser preenchido (ADR-13). |
| Pendente | Marca do que ainda falta fazer ou provar. |
| A definir | Marca do que depende do ambiente real e ainda não foi decidido (ADR-14). |
| Documentação neutra | As pastas `requisitos/`, `design/`, `arquitetura/`, `operacao/` e `usuario/`: valem para qualquer lugar, sem citar ferramenta (ADR-14). |
| Documentação de teste | A pasta `prototipo/`: como o protótipo foi feito e testado, com as ferramentas (ADR-14). |
| Erro (E01…) | Situação de falha catalogada em `requisitos/10-catalogo-de-erros.md`. |
| ADR | Registro curto de uma decisão: contexto, decisão e consequência. |
| RN / RF / RNF | Regra de negócio / requisito funcional / requisito não funcional. |
| UC | Caso de uso. |

## Termos do protótipo
Só aparecem em `prototipo/`.

| Termo | Significado |
|---|---|
| App da web | Forma de publicar o leitor do protótipo (Google Apps Script) com um link que termina em `/exec`. |
| JSONP | Resposta em forma de chamada de função, que deixa a página aberta por duplo clique ler o leitor. |
| BEM | Padrão de nomes de classe CSS: `bloco__elemento--variacao` (ADR-06). |
