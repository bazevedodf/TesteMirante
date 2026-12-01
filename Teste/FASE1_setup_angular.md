# Testes — FASE 1: Setup do Ambiente, Projeto Angular 19 e Design System

- **Data:** 01/12/2026
- **Fase/Tarefa:** Fase 1 — Setup do Ambiente, Projeto Angular 19 Standalone e Design System (`Front-End/`)
- **Status:** ✅ Aprovado

---

## 1. Descrição do que foi testado
Validação da criação do projeto **Angular 19 Standalone** dentro da pasta `Front-End/`, da estrutura de diretórios no padrão NomadeCore (`core/`, `layouts/`, `pages/`, `shared/`, `styles/`), dos tokens CSS em paleta verde-petróleo e do funcionamento da suíte de build e testes unitários (Jasmine/Karma).

---

## 2. Passo a passo para reproduzir os testes

### Teste 1 — Build de Produção (`ng build`)
1. Abrir o terminal na raiz do repositório e acessar a pasta do Front-End:
   ```bash
   cd Front-End
   ```
2. Executar o build de produção:
   ```bash
   npx ng build
   ```
3. **Critério de sucesso:** Compilação finalizada com código `0`, gerando o bundle em `Front-End/dist/teste-mirante` sem erros ou warnings bloqueantes.

### Teste 2 — Testes Unitários (`ng test`)
1. Dentro de `Front-End/`, executar os testes unitários em modo headless:
   ```bash
   npx ng test --watch=false --browsers=ChromeHeadless
   ```
2. **Critério de sucesso:** Karma conecta no `ChromeHeadless` e executa toda a suíte inicial com `SUCCESS`.

### Teste 3 — Conferência de Estrutura e Design System
1. Verificar a existência das pastas em `Front-End/src/app/`:
   - `core/models/`, `core/services/`
   - `layouts/`
   - `pages/`
   - `shared/components/`, `shared/directives/`, `shared/pipes/`, `shared/validators/`
2. Verificar os arquivos de Design System em `Front-End/src/styles/`:
   - `_variables.scss` (CSS Custom Properties verde-petróleo)
   - `_typography.scss`
   - `styles.scss` importando `_variables` e `_typography`

---

## 3. Resultado Obtido (01/12/2026)
- **`npx ng build`:** ✅ Passou em `1.885s` (`Initial total: 245.28 kB`, zero erros).
- **`npx ng test --watch=false --browsers=ChromeHeadless`:** ✅ Passou (`TOTAL: 3 SUCCESS` em `0.219 secs` no Chrome Headless 157.0.0.0).
- **Estrutura de pastas e tokens:** ✅ Conferidos e compilados no bundle final.

