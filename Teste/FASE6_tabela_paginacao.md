# Testes — FASE 6: Tela 1 — Barra de Ações, Tabela de Resultados e Paginação

- **Data:** 01/12/2026
- **Fase/Tarefa:** Fase 6 — Pipes pt-BR (`MoedaBrPipe`, `DataBrPipe`), `BarraAcoesLoteComponent`, `TabelaLotesComponent`, `PaginacaoComponent` e integração na `ConsultaLotesPageComponent`
- **Status:** ✅ Aprovado

---

## 1. Descrição do que foi testado
Validação completa da **Tela 1 (Consulta de Lotes — Outros Créditos/Débitos)**:
- Formatação pt-BR de valores monetários (`1.000,00`) e datas (`26/04/2026` e `27/04/2026, 12:35:11`).
- Barra de ações com regra condicional (`Alterar`, `Excluir`, `Visualizar` e `Visualizar Justificativa` habilitados apenas com **1 lote selecionado**; `Confirmar` e `Enviar` com **>= 1 selecionado**; `Incluir` sempre habilitado).
- Tabela com seleção individual e "selecionar todos", destaque da linha selecionada, loading e empty state.
- Paginação (`<<`, `<`, números, `>`, `>>`) e ações em memória (`Confirmar`, `Enviar`, `Excluir`, `Visualizar Justificativa`).

---

## 2. Passo a passo para reproduzir os testes

### Teste 1 — Build e Testes Unitários (`ng build` e `ng test`)
1. Acessar `Front-End/` e executar:
   ```bash
   npx ng build
   npx ng test --watch=false --browsers=ChromeHeadless
   ```
2. **Casos cobertos na Fase 6 (15 novos testes, total 48):**
   - `MoedaBrPipe` (`3 specs`) e `DataBrPipe` (`3 specs`).
   - `BarraAcoesLoteComponent` (`3 specs`): regra de 0, 1 e 2+ lotes selecionados e emissão de eventos.
   - `TabelaLotesComponent` (`3 specs`): formatação pt-BR, checkbox individual/total e empty state.
   - `PaginacaoComponent` (`2 specs`): destaque da página ativa e navegação.
   - `ConsultaLotesPageComponent` (`4 specs`): carga paginada, mudança de página limpando seleção, confirmação de lote e tratamento de erro.

### Teste 2 — Validação Visual no Navegador (`http://localhost:4200/`)
1. Acessar `http://localhost:4200/` (com `ng serve --port 4200` ativo).
2. Verificar que inicialmente apenas o painel **Filtros** é exibido (barra de ações, tabela e paginação permanecem ocultas até clicar em **Pesquisar**).
3. Clicar em **Pesquisar** sem preencher nenhum filtro: confirmar que todos os 12 registros mockados são carregados (5 na página 1) junto com barra de ações e paginação.
4. Sem nenhum lote selecionado, verificar que apenas **INCLUIR** está habilitado na barra de ações.
5. Selecionar **1 lote** (ex.: ID `2`): confirmar que todos os 7 botões ficam habilitados e a linha fica destacada.
6. Selecionar **2 lotes**: confirmar que `ALTERAR`, `EXCLUIR`, `VISUALIZAR` e `VISUALIZAR JUSTIFICATIVA` ficam desabilitados automaticamente.
7. Clicar em **CONFIRMAR** ou **ENVIAR** e confirmar a atualização da situação na tabela.
8. Clicar em **Limpar**: confirmar que os filtros resetam e a barra/tabela/paginação voltam a ficar ocultas até nova pesquisa.

---

## 3. Resultado Obtido (01/12/2026)
- **`npx ng build`:** ✅ Passou em `2.552s` sem erros.
- **`npx ng test --watch=false --browsers=ChromeHeadless`:** ✅ `TOTAL: 50 SUCCESS` (50 de 50 testes passando em `4.651 secs`).
- **`http://localhost:4200/`:** ✅ Recarregado automaticamente via HMR para visualização.

