# 06 · Critérios de UX

> **Para que serve:** definir como medir se a experiência atende o usuário.
> **Quem lê:** design e desenvolvimento.
> **Referência:** ISO 9241-210 (só nomes de seção)

## O que já existe no código (não avaliado)
- Foco visível em links, botões e na caixa de texto (contorno azul).
- Idioma da página definido como pt-BR.
- Logo com nome acessível ("ÓRBITA") na capa; avatar escondido de leitores de tela.
- Na Solicitação: logo do topo e seta de voltar com `aria-label` ("ÓRBITA, ir para a capa" e "Voltar para a capa"); ícones com `aria-hidden`.
- Botão "Buscar solicitação" é um `<button>` de verdade (Tab e Enter); fica desativado enquanto busca.
- Área do e-mail com `aria-live="polite"` e `aria-busy` durante a busca, para o leitor de tela anunciar o conteúdo novo.
- Resposta (versão 2): botões de verdade; caixa de texto com rótulo visível ligado a ela; ao abrir, o foco vai para a caixa; ao cancelar, volta para "Responder solicitação"; o aviso de para e assunto e a situação ficam ligados à caixa (`aria-describedby`); a situação é anunciada (`role="status"`); resposta vazia marca a caixa como inválida (`aria-invalid`); a informação de abertura e a mensagem de sucesso ficam abaixo dos botões, em destaque e anunciadas (`role="status"`); o botão "Marcar como enviada" só aparece depois de abrir o e-mail. RN-22: com a resposta aberta, "Responder via e-mail" some (fica oculto, não só apagado) e a caixa fica só para leitura; ao marcar, o foco vai para "Complementar resposta"; "Encerrar e voltar ao início" põe o foco em "Buscar solicitação".

## Critérios de avaliação
- **Acessibilidade (piso):** RNF-09 a RNF-14, na ISO/IEC 40500 nível AA. O estado de cada um está em `../requisitos/07-verificacao-e-evidencias.md`.
- **Equidade (meta):** princípio em `01-contexto-de-uso.md`. Medição abaixo.

## Medição de equidade
Resultado equivalente = cada perfil conclui as tarefas UC-01 (ver a solicitação) e UC-02 (responder a solicitação) com sucesso, tempo e esforço comparáveis.

| Perfil | Tarefa | Sucesso | Tempo | Esforço percebido |
|---|---|---|---|---|
| Sem deficiência, computador e boa conexão (referência) | UC-01, UC-02 | sem insumo | sem insumo | sem insumo |
| Usa só teclado | UC-01, UC-02 | sem insumo | sem insumo | sem insumo |
| Usa leitor de tela | UC-01, UC-02 | sem insumo | sem insumo | sem insumo |
| Baixa visão (zoom de 200%) | UC-01, UC-02 | sem insumo | sem insumo | sem insumo |
| Conexão lenta | UC-01, UC-02 | sem insumo | sem insumo | sem insumo |

Sem insumo: ainda não há testes com usuários.
