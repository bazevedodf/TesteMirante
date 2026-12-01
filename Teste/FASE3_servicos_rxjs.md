# Testes — FASE 3: Camada de Serviços RxJS (`core/services/`)

- **Data:** 01/12/2026
- **Fase/Tarefa:** Fase 3 — Serviços RxJS (`LoteService` e `DominioService`)
- **Status:** ✅ Aprovado

---

## 1. Descrição do que foi testado
Validação da camada de serviços em memória usando `Observables` (`of` + `delay` e `throwError`):
- **`DominioService`:** listagem de instituições, históricos e PAs, busca de conta corrente ativa (`44444` — `Ana Paula Costa`) e retorno de erro para conta inexistente ou encerrada (`99999`).
- **`LoteService`:** pesquisa com paginação e filtros por faixa/situação, simulação de erro na API, ações de lote (`enviarLotes`, `confirmarLotes`, `excluirLotes`) e CRUD de lançamentos (`adicionar`, `atualizar`, `duplicar`, `excluir`) com recálculo automático de quantidade e valor do lote.

---

## 2. Passo a passo para reproduzir os testes

### Teste 1 — Build de Produção (`ng build`)
1. Acessar `Front-End/` e executar:
   ```bash
   npx ng build
   ```
2. **Critério de sucesso:** Compilação sem erros.

### Teste 2 — Testes Unitários (`ng test`)
1. Dentro de `Front-End/`, executar:
   ```bash
   npx ng test --watch=false --browsers=ChromeHeadless
   ```
2. **Casos cobertos:**
   - `src/app/core/services/dominio.service.spec.ts` (4 specs)
   - `src/app/core/services/lote.service.spec.ts` (5 specs)
   - Demais suítes das fases anteriores (6 specs)

---

## 3. Resultado Obtido (01/12/2026)
- **`npx ng build`:** ✅ Passou em `2.252s` sem erros.
- **`npx ng test --watch=false --browsers=ChromeHeadless`:** ✅ `TOTAL: 15 SUCCESS` (15 de 15 testes passando em `4.104 secs`).

