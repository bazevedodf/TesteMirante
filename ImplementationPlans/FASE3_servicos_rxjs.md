# FASE 3 — Camada de Serviços RxJS (`core/services/`)
> Data: 01/12/2026 · Status: Concluído · Objetivo: Implementar os serviços RxJS em memória (`LoteService` e `DominioService`) simulando chamadas de API com `of` + `delay` e `throwError`, cobrindo pesquisa paginada, filtros, busca de conta corrente e CRUD de lotes/lançamentos.

---

## Detalhes de Revisão (User Review Required)
> [!IMPORTANT]
> - **Separação em 2 Serviços Coesos:**
>   1. `LoteService` (`core/services/lote.service.ts`): pesquisa paginada com filtros, ações em lote (`Confirmar`, `Enviar`, `Excluir`, `Criar`) e CRUD de lançamentos (`adicionar`, `atualizar`, `excluir`, `duplicar`) com recálculo automático de `quantLancamentos` e `valor` do lote.
>   2. `DominioService` (`core/services/dominio.service.ts`): listagem de instituições, históricos, PAs e busca de Conta Corrente por número (tratando conta inexistente ou inativa via `throwError`).
> - **Simulação Realista de API:** Todas as operações retornam `Observable` usando `of(...).pipe(delay(...))` (e `throwError` controlado para simular erro de API/conta não encontrada).

### Análise de Impacto (Obrigatória)
- **Prós:**
  - Desacoplamento completo entre UI e camada de dados; componentes apenas consomem `Observables`.
  - Facilita estados de *loading* e tratamento de erro na interface.
  - Substituição trivial por `HttpClient` real no futuro.
- **Contras:**
  - Dados em memória são reiniciados ao dar F5 no navegador (esperado pelo escopo sem back-end).
- **Impacto Arquitetural:**
  - Define a API interna consumida pelos Smart Components (`pages/`) nas Fases 5, 6 e 7.

---

## Questões em Aberto
> [!WARNING]
> 1. A divisão em `LoteService` e `DominioService` com operações RxJS em memória descrita acima está aprovada para iniciarmos o desenvolvimento da Fase 3?

---

## Alterações Propostas

### Serviços (`Front-End/src/app/core/services/`)
#### [NEW] `lote.service.ts`
Serviço singleton (`providedIn: 'root'`) com pesquisa filtrada/paginada e operações de lote e lançamento em memória.
#### [NEW] `lote.service.spec.ts`
Testes unitários cobrindo filtros, paginação, alteração de status (`Enviar`/`Confirmar`), exclusão, inclusão/alteração/duplicação/exclusão de lançamentos e simulação de erro.
#### [NEW] `dominio.service.ts`
Serviço singleton (`providedIn: 'root'`) para catálogos e busca de `ContaCorrente`.
#### [NEW] `dominio.service.spec.ts`
Testes unitários cobrindo catálogos, busca de conta ativa (`44444`), conta inativa (`99999`) e conta inexistente.

---

## Plano de Verificação
- Executar `npx ng build` (zero erros).
- Executar `npx ng test --watch=false --browsers=ChromeHeadless` validando todas as suítes (`dados-contabeis.mock`, `lote.service`, `dominio.service`).
- Registrar roteiro e resultados em `Teste/FASE3_servicos_rxjs.md`.

