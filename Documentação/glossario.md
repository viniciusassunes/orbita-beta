# Glossário

> **Para que serve:** definir os termos usados em toda a documentação (único glossário).
> **Quem lê:** devs e designers.
> **Referência:** —

| Termo | Significado |
|---|---|
| Solicitação | Pedido feito à Comunicação por e-mail. Também é o nome da única tela do sistema, que o mostra. |
| Entrada | Capa do sistema, com o atalho para a Solicitação. Não é tela do sistema (ADR-08). |
| Leitor | Script em Google Apps Script que lê a caixa Gmail e devolve JSON. |
| Palavra-chave | Termo que precisa estar no assunto ou no corpo para o e-mail passar pelo leitor. |
| Caixa de teste | Conta Gmail pessoal usada só para testes. |
| App da web | Forma de publicar um Apps Script com um link (`/exec`). |
| JSONP | Resposta em forma de chamada de função, que deixa a página aberta por duplo clique ler o leitor. |
| Modo exemplo | Funcionamento da tela sem leitor: com `leitorUrl` vazio, ela mostra um e-mail fictício (RF-07). |
| Buscar solicitação | Botão da tela Solicitação que lê a caixa de novo sem recarregar a página (RF-08). |
| Teste de leitura | Teste do RF-08: apagar o e-mail no Gmail e buscar de novo; ele precisa sumir da tela. |
| Critério de pronto | Lista de 7 itens que uma peça precisa cumprir para contar como pronta (ADR-11). |
| MVP | Versão mínima, feita para provar que a lógica funciona. |
| BEM | Padrão de nomes de classe CSS: `bloco__elemento--variacao`. |
| Acessibilidade | Capacidade de pessoas com deficiência usarem o sistema. Piso: ISO/IEC 40500 nível AA (ADR-12). |
| Equidade | Meta de design: resultado equivalente para pessoas com diferentes capacidades, contextos e recursos, e não só acesso (ADR-12). |
| ISO/IEC 40500 | Norma internacional idêntica à WCAG 2.0, com as regras de acessibilidade para conteúdo web. |
| Sem insumo | Marca de um campo ou seção que já existe mas ainda não tem dado para ser preenchido (ADR-13). |
| Pendente | Marca do que ainda falta fazer ou provar. |
| ADR | Registro curto de uma decisão: contexto, decisão e consequência. |
| RN / RF / RNF | Regra de negócio / requisito funcional / requisito não funcional. |
| UC | Caso de uso. |
