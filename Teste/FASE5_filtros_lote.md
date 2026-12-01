# Testes — FASE 5: Tela 1 — Painel de Filtros Recolhível

- **Data:** 01/12/2026
- **Fase/Tarefa:** Fase 5 — Refino da Sidebar/Header (`ShellLayoutComponent`), Validador Customizado (`faixaDeAteValidator`), Diretiva BRL (`BrlCurrencyMaskDirective`) e `FiltrosLoteComponent`
- **Status:** ✅ Aprovado

---

## 1. Descrição do que foi testado
Validação do painel de filtros recolhível com `ReactiveFormsModule`, validador customizado de faixas (`ID Lote`, `Valor Lote`, `Data Entrada`), máscara monetária BRL mantendo `number | null` no `FormControl`, e integração reativa na `ConsultaLotesPageComponent` com loading e tratamento de erro.

---

## 2. Passo a passo para reproduzir os testes

### Teste 1 — Build e Testes Unitários (`ng build` e `ng test`)
1. Acessar `Front-End/` e executar:
   ```bash
   npx ng build
   npx ng test --watch=false --browsers=ChromeHeadless
   ```
2. **Casos cobertos na Fase 5 (13 novos testes, total 30):**
   - `faixaDeAteValidator` e `dataValidaValidator` (`7 specs`): faixa parcial válida, faixa numérica válida, faixa numérica invertida (`De > Até`), faixa de data invertida, ano fora da faixa (`1900–2100`) e data inexistente (`31/02`).
   - `BrlCurrencyMaskDirective` (`3 specs`): formatação pt-BR durante digitação mantendo `number`, atualização programática e limpeza para `null`.
   - `FiltrosLoteComponent` (`4 specs`): expandir/recolher, emissão de filtros ao pesquisar, bloqueio quando faixa está inválida e reset via `Limpar`.
   - `ConsultaLotesPageComponent` (`3 specs` incluindo o base): carregamento inicial, filtragem via evento do componente filho e exibição de alerta de erro simulado.

### Teste 2 — Teste Manual no Navegador (`http://localhost:4200/`)
1. Subir o servidor em `Front-End/`:
   ```bash
   npx ng serve --port 4200 --open
   ```
2. Verificar a sidebar com ícone superior e item ativo **Contábil**, além do cabeçalho **Outros Créditos/Débitos**.
3. Clicar no botão chevron (`^`) no canto superior direito do card **Filtros** para recolher e expandir o painel.
4. Em **Valor Lote**, digitar `100000` em `De` (deve exibir `1.000,00`) e `50000` em `Até` (`500,00`): confirmar a mensagem de erro e o botão `Pesquisar` desabilitado.
5. Corrigir para `De: 500,00` e `Até: 2.000,00` e clicar em **Pesquisar**: confirmar que a contagem de lotes encontrados atualiza abaixo do painel.
6. Testar em viewport mobile (`375px` via F12) confirmando zero scroll horizontal e empilhamento dos campos.

---

## 3. Resultado Obtido (01/12/2026)
- **`npx ng build`:** ✅ Passou em `2.498s` sem erros.
- **`npx ng test --watch=false --browsers=ChromeHeadless`:** ✅ `TOTAL: 33 SUCCESS` (33 de 33 testes passando em `4.404 secs`).
- **`npx ng serve --port 4200 --open`:** ✅ Servidor iniciado e mantido ativo em `http://localhost:4200/` para visualização.

