# Testes — FASE 7: Tela 2 — Modal "Incluir Lançamento" e Grade de Lançamentos

- **Data:** 01/12/2026
- **Fase/Tarefa:** Fase 7 — `LancamentoModalComponent`, `LoteLancamentosComponent` e fluxo completo na `ConsultaLotesPageComponent`
- **Status:** ✅ Aprovado

---

## 1. Descrição do que foi testado
Validação completa da **Tela 2 (Grade de Lançamentos do Lote + Modal "Incluir Lançamento")**:
- Abertura do fluxo de Lote/Lançamentos ao clicar em `INCLUIR` (criando novo lote + abrindo modal), `ALTERAR` ou `VISUALIZAR` (com 1 lote selecionado).
- Busca de Conta Corrente via lupa e via digitação com `debounceTime(400)`, exibindo nome do titular (`44444` → `Ana Paula Costa`) ou erro simulado (`00000` / `99999`).
- Validações reativas (`Conta Corrente *`, `Valor * > 0` com máscara BRL, `Histórico *`, `Documento *`, `PA *`, `Situação` somente leitura `"Pendente"`).
- Operações de lançamento em memória (`Incluir`, `Alterar`, `Visualizar`, `Duplicar`, `Excluir`) recalculando quantidade e valor total do lote.

---

## 2. Passo a passo para reproduzir os testes

### Teste 1 — Build e Testes Unitários (`ng build` e `ng test`)
1. Acessar `Front-End/` e executar:
   ```bash
   npx ng build
   npx ng test --watch=false --browsers=ChromeHeadless
   ```
2. **Casos cobertos na Fase 7 (total 56 testes):**
   - `LancamentoModalComponent` (`4 specs`): situação inicial `Pendente`, busca por lupa, confirmação válida e fechamento com `Escape`.
   - `LoteLancamentosComponent` (`3 specs`): exibição de totais/lançamentos, duplicar e incluir.
   - `ConsultaLotesPageComponent` (`5 specs`): criação de lote + inclusão de lançamento recalculando valor, duplicação/exclusão na grade e erro simulado.

### Teste 2 — Validação Manual no Navegador (`http://localhost:4200/`)
1. Acessar `http://localhost:4200/`.
2. Pesquisar na Tela 1, selecionar **1 lote** (ex.: Lote `2`) e clicar em **INCLUIR** na barra de ações (ou clicar em **ALTERAR** → **INCLUIR**). *(Com 0 ou 2+ lotes selecionados, **INCLUIR** permanece desabilitado.)*
3. No modal **INCLUIR LANÇAMENTO**:
   - Digitar `44444` em **Conta Corrente** e clicar na lupa (ou aguardar 400ms): confirmar exibição de **Ana Paula Costa**.
   - Testar conta inexistente (`00000`) ou encerrada (`99999`): confirmar mensagem de erro e botão `Confirmar` desabilitado.
   - Voltar para `44444`, preencher **Valor** (`1.000,00`), **Documento** (`DOC-123`), **PA** e clicar em **Confirmar**.
4. Confirmar que o lançamento aparece imediatamente na grade de Lançamentos e atualiza **Quant. Lançamentos** e **Valor Total** do lote.
5. Testar **DUPLICAR**, **ALTERAR**, **VISUALIZAR** e **EXCLUIR** na grade, além da tecla `Esc` no modal e botão **Voltar para Consulta**.

---

## 3. Resultado Obtido (01/12/2026)
- **`npx ng build`:** ✅ Passou em `3.262s` sem erros.
- **`npx ng test --watch=false --browsers=ChromeHeadless`:** ✅ `TOTAL: 56 SUCCESS` (56 de 56 testes passando em `4.613 secs`).
- **`http://localhost:4200/`:** ✅ Recarregado via HMR e pronto para visualização.

