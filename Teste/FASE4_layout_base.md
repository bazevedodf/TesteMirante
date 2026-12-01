# Testes — FASE 4: Layout Base e Cabeçalho (`layouts/`)

- **Data:** 01/12/2026
- **Fase/Tarefa:** Fase 4 — `ShellLayoutComponent` (`layouts/shell-layout/`) e `ConsultaLotesPageComponent` (`pages/consulta-lotes/`)
- **Status:** ✅ Aprovado

---

## 1. Descrição do que foi testado
Validação do layout base da aplicação em 3 arquivos obrigatórios (`.ts`, `.html`, `.scss`), com sidebar `"Contábil"`, cabeçalho `"Outros Créditos/Débitos"`, breadcrumb `Início > Outros Créditos/Débitos`, roteamento inicial (`app.routes.ts`) e comportamento responsivo Mobile-First via signal `menuMobileAberto`.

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
   - `ShellLayoutComponent`: renderização do título, breadcrumb, menu `Contábil` e alternância/fechamento do `signal` `menuMobileAberto`.
   - `ConsultaLotesPageComponent`: renderização do container da Tela 1.
   - `AppComponent`: presença de `<router-outlet>`.

### Teste 3 — Validação Visual Manual (Desktop e Mobile)
1. Dentro de `Front-End/`, iniciar o servidor:
   ```bash
   npx ng serve --port 4200
   ```
2. Abrir `http://localhost:4200/` no navegador e verificar:
   - Desktop (`>= 768px`): sidebar estreita à esquerda com item **Contábil**, título e breadcrumb visíveis, zero scroll horizontal.
   - Mobile (`375px`): botão de menu no cabeçalho abre/fecha a sidebar como *drawer*, sem overflow horizontal e sem erros no Console (F12).

---

## 3. Resultado Obtido (01/12/2026)
- **`npx ng build`:** ✅ Passou em `2.120s` sem erros.
- **`npx ng test --watch=false --browsers=ChromeHeadless`:** ✅ `TOTAL: 17 SUCCESS` (17 de 17 testes passando em `4.289 secs`).
- **`npx ng serve --port 4200`:** ✅ Servidor subiu em `1.733s` sem erros de compilação. *(A inspeção automatizada via Chrome DevTools MCP aguardou autorização de depuração remota no navegador; os testes de DOM/componente passaram em ChromeHeadless e o roteiro manual acima fica disponível para conferência visual direta.)*

