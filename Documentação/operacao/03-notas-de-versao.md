# 03 · Notas de versão

> **Para que serve:** registrar o que cada versão entrega, o que foi provado e o que ainda falha.
> **Quem lê:** todas as frentes.
> **Referência:** ISO/IEC 20000-1 (só nomes de seção) · gestão de mudanças e liberação

## Versão 3 · 06/12/2026 (commit cc42eda; em construção: a5bae68)
**Entrega**
- A resposta preparada leva, no fim, a pergunta "Sua demanda foi entregue?" com os links Sim e Não, que abrem a confirmação pronta para a caixa de solicitações (RF-12, RN-12).
- O leitor separa as confirmações das solicitações e liga cada uma à sua solicitação pelo código e pelo remetente; vale a mais recente (RF-13, RN-10, RN-11). Continua somente leitura. **Exige publicar nova versão do leitor.**
- Faixa de entrega acima do cartão: "Aguardando a confirmação do solicitante.", "Entrega validada pelo solicitante." ou "O solicitante contestou a entrega.", com ícone e data (RF-14).
- Ajuste visual [U]: voltar em botão redondo, faixa sem borda, botões com texto de 20 px, seta de responder 2 px acima.
- Nova configuração do ambiente: quantidade máxima de conversas de confirmação por busca.

**Provado**
- T-22 passou em 06/12/2026: leitor novo publicado; faixa "aguardando" na tela real; resposta com a pergunta e os links; confirmação Sim enviada pelo solicitante e recebida; depois de uma correção no leitor, a faixa "Entrega validada pelo solicitante.".
- T-23 passou: o Não, mais recente, virou "O solicitante contestou a entrega.".
- T-24 passou: assunto alterado e confirmação de outra conta não mudam a faixa.
- Figuras 2, 4, 5, P2 e P3 atualizadas com a faixa e a confirmação.

**Correção durante os testes**
- O leitor não achava a confirmação: a busca pela integração não junta forma com e sem acento, e o remetente chegava codificado (R-17). Corrigido: busca com as duas formas e endereço decodificado. **Exige publicar nova versão do leitor.**

**Ajuste anotado (não aplicado)**
- Com a janela estreita, o botão de voltar fica em cima do logo.

## Versão 2 · 06/12/2026 (commit 017880a)
**Entrega (só a tela; o leitor não muda)**
- Resposta rústica (tratativa), abaixo do cartão: botão "Responder solicitação", caixa de texto, "Responder via e-mail" e "Cancelar" (RF-09).
- "Responder via e-mail" abre o serviço de e-mail do usuário em nova aba, já preenchido: para, "Re:" + assunto e o texto (RF-10, RN-08). O usuário confere e envia.
- Resposta vazia não sai (RN-07, E05); aba bloqueada avisa (E06).
- Nova configuração: conta que responde.
- Botão "Enviar resposta" renomeado para "Responder via e-mail": ele não envia, só abre o e-mail [U].
- Informação "A resposta foi aberta numa nova aba…" em destaque, abaixo dos botões (estilo informativo, ↗) [U].
- Botão "Marcar como respondida", com a mensagem de sucesso "Solicitação marcada como respondida." (verde, ✓). Só visual: não grava e não impede responder de novo (RF-11, RN-09) [IA>U].
- Texto do aviso E03 trocado por linguagem de usuário, com a informação técnica numa linha pequena [IA>U]. O leitor não muda: o texto vem da tela.

**Provado**
- T-11 (abrir e cancelar a resposta) passou em 06/12/2026.
- T-12 (resposta vazia não sai, E05) passou em 06/12/2026.
- T-13 (resposta de verdade, na conta da caixa de teste) passou em 06/12/2026. Confirmou o R-10: a resposta chega separada da conversa.
- T-14 (sem a conta que responde) rodado em 06/12/2026: confirmou o R-11. A conta configurada só vale com login nela no navegador; sem isso, abre a conta padrão sem avisar.
- T-15 (acentos, símbolos e linhas) passou em 06/12/2026.
- T-16 (resposta longa) medido em 06/12/2026: até ~3.750 caracteres com acentos abre inteiro; a partir de ~4.375, o serviço de e-mail recusa (R-12).
- T-17 (nova aba bloqueada) rodado em 06/12/2026: o navegador abriu a aba mesmo com pop-ups bloqueados; o aviso E06 não apareceu e fica como proteção.
- T-18 (regressão) passou em 06/12/2026: leitor real, tela vazia e E03 sem o botão "Responder solicitação". Propriedade de palavras-chave ausente também dá E03.
- **T-19 (ponta a ponta) passou em 06/12/2026: a solicitação chegou, foi lida, foi respondida pela tela e a resposta chegou ao solicitante. Espinha dorsal comprovada.**
- Ficaram a executar, sem bloquear o fechamento [U]: T-20 (texto novo do E03), T-21 (marcar como respondida) e o passo 2 do T-18 (buscar com a resposta aberta). Detalhes: `../prototipo/03-testes-realizados.md`.

**Revisão da versão 2 (06/12/2026)**
- Documentação revisada (termos, numeração, glossário, estados de prova) e figuras 1 a 6 e P1 a P4 atualizadas com a resposta.

**Problemas conhecidos**
- R-10: a resposta sai como e-mail novo, fora da conversa (confirmado no T-13).
- R-11: sem a conta configurada, abre a conta padrão do navegador; com a conta configurada mas sem login nela, abre outra conta sem avisar.
- R-12: resposta longa (acima de ~3.750 caracteres com acentos no protótipo) não abre no serviço de e-mail. Aceito na versão 2 [U].
- R-13: o Órbita não registra que a solicitação foi respondida ("Marcar como respondida" é só visual).

Ambiente: teste.

## Versão 1 · 05/12/2026 (commit 62ecc0b)
**Entrega (leitor e um texto da tela)**
- Busca na caixa só com as palavras-chave; o limite de quantidade vale depois desse filtro (RF-01, fecha R-06).
- Ordem cronológica: o mais recente é a maior data e hora da mensagem original (RN-04, fecha R-07).
- Nome interno da confirmação da palavra-chave ajustado à convenção de código (ADR-06).
- Tela: o aviso de vazio passou de "Nenhum e-mail recebido." para "Nenhuma solicitação encontrada." [U].

**Provado**
- T-07 (ordem cronológica, RN-04) e T-08 (busca restrita, RF-01) passaram em 05/12/2026.
- T-09: a busca da caixa de teste ignora acentos.
- T-10 (regressão): passou por completo (T-01, T-02, T-04, T-06 e a tela vazia com o texto novo; complementos de 05/12/2026, 23:30 e 23:32).
- Detalhes: `../prototipo/03-testes-realizados.md`.

**Problemas conhecidos**
- R-08: a busca da caixa acha só palavras inteiras.
- R-09: o limite de quantidade corta antes da ordem cronológica, se houver mais conversas com palavra-chave que o limite.
- R-04 continua aberto.

Ambiente: teste.

## Versão 0 · 05/12/2026
**Entrega**
- Leitura da caixa, filtro por palavra-chave e entrega à tela (RF-01 a RF-03).
- Tela Solicitação com o e-mail mais recente, capa Entrada e navegação (RF-04, RF-05).
- Avisos de vazio e de erro, e modo exemplo (RF-06, RF-07).
- Botão "Buscar solicitação" (RF-08).

**Provado**
- RF-01 a RF-04 e RF-08 (`../requisitos/07-verificacao-e-evidencias.md`).

**Problemas conhecidos**
- R-04: nome e endereço reais aparecem na tela.
- Catálogo de erros: E01, E02 e E04 ainda não estão no código.

**Ajuste depois da entrega (05/12/2026)**
- Lista de palavras-chave saiu do código e foi para a configuração do leitor (RNF-15).
- RN-06 e E03 no código: lista vazia → leitor recusa a leitura, com o texto aprovado do E03.
- Provado em 05/12/2026: T-02b (filtro com a lista na configuração) e T-06 (lista vazia).

Ambiente: teste.
