# Testes — FASE 9: Evolução da Tela 2 (Documento CSC Completo, Pesquisa Evento, Anexos e Rodapé)

- **Data:** 02/12/2026
- **Fase/Tarefa:** Fase 9 — Adequação completa da Tela 2 aos 4 prints de referência
- **Status:** ✅ Aprovado

---

## 1. Descrição do que foi testado
Validação das 3 partes incrementais da Fase 9:
- **Parte 1:** `EventoContabil`, `AnexoLancamento`, `EVENTOS_CONTABEIS_MOCK` e `DominioService.pesquisarEventos(...)`.
- **Parte 2:** Seção `Documento CSC` completa (`PA *`, `ID Evento` + lupa + descrição, `Compl. Histórico *`, `Situação: Aguardando Processamento CCO`, `ID Doc CSC`) e sub-modal `Pesquisa Evento`.
- **Parte 3:** Seção `Anexo` (`ANEXOS` com `Visualizar`, `Incluir`, `Excluir`) e rodapé com `Manter dados na tela`, `INCLUIR` e `FECHAR`.

---

## 2. Passo a passo para reproduzir os testes

### Teste 1 — Build e Testes Unitários (`ng build` e `ng test`)
1. Acessar `Front-End/` e executar:
   ```bash
   npx ng build
   npx ng test --watch=false --browsers=ChromeHeadless
   ```
2. **Critério de sucesso:** 0 erros, 0 warnings e todos os **61 testes** passando.

### Teste 2 — Rotina Manual no Navegador (`http://localhost:4200/`)
1. Pesquisar na Tela 1, selecionar o Lote `2` e clicar em **INCLUIR**.
2. Na seção **Conta Corrente**, buscar conta `44444` (`Ana Paula Costa`), preencher Valor `250,00` e Documento `DOC-900`.
3. Na seção **Documento CSC**:
   - Clicar na lupa de **ID Evento** → abre o sub-modal **Pesquisa Evento**.
   - Testar busca por `ID Evento: 102` → clicar **Listar** → selecionar `102 | 300 | Centralizacao Titulo CSC Credito` → clicar **OK**.
   - Confirmar `102` e a descrição ao lado preenchidos no modal; preencher **Compl. Histórico \*** e conferir **Situação** `"Aguardando Processamento CCO"`.
4. Na seção **Anexo**:
   - Clicar em **Incluir** e selecionar um arquivo (ex.: `.pdf`) → conferir na tabela `ANEXOS`.
   - Selecionar a linha e testar **Visualizar** e **Excluir**.
5. Marcar **Manter dados na tela** e clicar em **INCLUIR** → confirmar que o lançamento é salvo e o modal permanece aberto para nova inclusão.
6. Desmarcar **Manter dados na tela** (ou clicar **FECHAR**) e conferir os lançamentos na grade do lote.

---

## 3. Resultado Obtido (02/12/2026)
- **`npx ng build`:** ✅ Passou em `3.402s` com **0 erros e 0 warnings**.
- **`npx ng test --watch=false --browsers=ChromeHeadless`:** ✅ `TOTAL: 61 SUCCESS` (61 de 61 testes passando em `5.566 secs`).
- **`http://localhost:4200/`:** ✅ Atualizado via HMR para teste no navegador.

