# FASE 9 — Evolução da Tela 2 (Documento CSC Completo, Pesquisa Evento, Anexos e Rodapé)
> Data: 02/12/2026 · Status: Concluído · Objetivo: Adequar a Tela 2 aos 3 prints completos do sistema legado, executando de forma incremental (parte por parte) com aprovação explícita em cada etapa.

---

## Detalhes de Revisão (User Review Required)
> [!IMPORTANT]
> Dividiremos a evolução em **3 partes incrementais** (cada uma com seus testes e build validados antes de avançar):
> 1. **Parte 1 — Modelos, Mock e Serviço de Eventos:**
>    - Criar `EventoContabil` e `AnexoLancamento` em `core/models/Lancamento.ts` (estendendo `Lancamento` e `LancamentoFormPayload` com `idEvento?`, `descricaoEvento?`, `complHistorico?`, `idDocCsc?`, `anexos?: AnexoLancamento[]`).
>    - Adicionar massa mock de eventos contábeis (`EVENTOS_CONTABEIS_MOCK`, incluindo `102 | 300 | Centralizacao Titulo CSC Credito | 31/12/2019`) em `dados-contabeis.mock.ts`.
>    - Adicionar `pesquisarEventos(campo, valor, paginacao)` no `DominioService` (RxJS `of` + `delay`).
> 2. **Parte 2 — Seção `Documento CSC` Completa + Sub-modal `"Pesquisa Evento"`:**
>    - Adicionar `ID Evento` (com lupa), `Compl. Histórico *`, `Situação` (`"Aguardando Processamento CCO"` somente leitura) e `ID Doc CSC` no `LancamentoModalComponent`.
>    - Criar `PesquisaEventoModalComponent` (`shared/components/pesquisa-evento-modal/` em 3 arquivos + `.spec.ts`) com filtro (`Campo de Busca`, `Valor`, `Listar`), tabela, paginação (`Anterior`, `Pagina X`, `Proxima`) e botões `OK` / `FECHAR`.
> 3. **Parte 3 — Seção `Anexo` + Rodapé (`Manter dados na tela`, `INCLUIR`, `FECHAR`):**
>    - Adicionar tabela `ANEXOS` (`Nome Reduzido do Arquivo`, `Descrição`, `Data Inclusão`, `ID Usuário`) e ações `Visualizar`, `Incluir` (seleção de arquivo em memória), `Excluir`.
>    - Adicionar checkbox `Manter dados na tela` e atualizar os botões do rodapé para `INCLUIR` / `FECHAR`.

### Análise de Impacto (Obrigatória)
- **Prós:**
  - Fidelidade total aos prints completos do modal `"INCLUIR LANÇAMENTO"` do sistema legado.
  - Entrega modularizada em 3 partes pequenas, mantendo build, testes (`ng test`) e `Teste/FASE9_evolucao_tela2.md` sempre verdes.
- **Contras:**
  - Aumenta o escopo de campos do `LancamentoModalComponent`, exigindo atenção ao orçamento de tamanho de estilo (`< 4.00 kB`) e acessibilidade de dois modais sobrepostos (`Esc` fecha apenas o sub-modal quando aberto).
- **Impacto Arquitetural:**
  - Estende `Lancamento` e `DominioService` de forma retrocompatível (campos novos opcionais nos mocks existentes).

---

## Questões em Aberto
> [!WARNING]
> 1. O plano [`FASE9_evolucao_tela2.md`](file:///g:/Projetos/TesteMirante/ImplementationPlans/FASE9_evolucao_tela2.md) está aprovado para iniciarmos a **Parte 1 (Modelos, Mock e Serviço de Eventos)**?

---

## Plano de Verificação (a cada parte)
- `npx ng build` (0 erros e 0 warnings)
- `npx ng test --watch=false --browsers=ChromeHeadless`
- Registro final em `Teste/FASE9_evolucao_tela2.md`

