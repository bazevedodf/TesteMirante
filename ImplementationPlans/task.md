# Checklist de Tarefas — TesteMirante

## Fase 0 — Governança & Estrutura Inicial
- [x] Inicializar repositório Git (`main`) e conectar remote `origin`
- [x] Criar e estruturar `GEMINI.md` com padrões Front-End e Antigravity Agency Workflow
- [x] Criar `.gitignore`
- [x] Criar `BACKLOG.md`
- [x] Criar `README.md` inicial
- [x] Realizar primeiro commit incremental (`chore: estrutura inicial, governanca e documentacao base`)

## Fase 1 — Setup do Ambiente, Projeto Angular e Design System
- [x] Verificar Node.js (`v26.13.1`), npm (`11.20.0`) e Angular CLI
- [x] Aguardar aprovação do plano (`ImplementationPlans/FASE1_setup_angular.md`)
- [x] Gerar projeto Angular 19 Standalone (SCSS + Routing) na raiz
- [x] Instalar dependências npm (`npm install`) e mover projeto Angular para `Front-End/`
- [x] Criar estrutura de pastas (`core/`, `layouts/`, `pages/`, `shared/`)
- [x] Criar Design System (`Front-End/src/styles/_variables.scss`, `_typography.scss`, `styles.scss`) e ajustar `Front-End/src/index.html`
- [x] Validar `npx ng build`, `npx ng test --watch=false --browsers=ChromeHeadless` e registrar em `Teste/FASE1_setup_angular.md`
- [x] Atualizar `README.md` e `BACKLOG.md`
- [x] Realizar commit incremental da Fase 1 (`chore(setup): cria projeto Angular 19 standalone e design system verde-petroleo`)
