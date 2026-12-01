# FASE 1 — Setup do Ambiente, Projeto Angular e Design System
> Data: 01/12/2026 · Status: Concluído · Objetivo: Criar a base Angular 17+ (Standalone + SCSS), estruturar pastas no padrão NomadeCore e configurar os tokens do Design System em tons de verde-petróleo.

---

## Detalhes de Revisão (User Review Required)
> [!IMPORTANT]
> - **Localização do projeto Angular:** Criar o projeto Angular diretamente na **raiz** (`TesteMirante/`), permitindo que o avaliador execute `npm install` e `ng serve` logo após clonar o repositório, mantendo `BACKLOG.md`, `GEMINI.md` e `ImplementationPlans/` organizados na raiz.
> - **Versão:** Angular **19** via `npx @angular/cli@19` (Standalone Components por padrão, TypeScript 5.5+, `@if`/`@for`, Signals). Ambiente verificado: Node `v26.13.1` e npm `11.20.0` (sem Angular CLI global instalado).
> - **Estilização:** **SCSS Vanilla** com **Design Tokens (CSS Custom Properties)** em `src/styles/` reproduzindo fielmente a paleta verde-petróleo das imagens de referência (`#003641` cabeçalho da tabela, `#00796B` / `#00897B` ações primárias, `#F4F6F8` fundo, `#FFFFFF` cards).

### Análise de Impacto (Obrigatória)
- **Prós:**
  - Fidelidade visual direta às telas de referência (verde-petróleo corporativo) sem precisar sobrescrever estilos de bibliotecas externas.
  - Bundle leve e setup direto na raiz (`npm install` / `ng serve` sem subpastas).
  - Estrutura `core/`, `layouts/`, `pages/`, `shared/`, `styles/` alinhada ao padrão NomadeCore desde o primeiro commit de código.
- **Contras:**
  - Componentes como modal, tabela e filtros precisam de cuidado explícito com acessibilidade (`aria-*`, foco/Esc no modal) e responsividade mobile-first.
- **Impacto Arquitetural:**
  - Estabelece a árvore de diretórios, o `angular.json` (com `stylePreprocessorOptions` apontando para `src/styles/`) e os tokens CSS que serão consumidos por todas as fases de 2 a 8.

---

## Questões em Aberto
> [!WARNING]
> 1. Aprova a criação do projeto Angular 19 (Standalone + SCSS Vanilla com Design Tokens verde-petróleo) diretamente na raiz do repositório?

---

## Alterações Propostas

### Configuração & Raiz
#### [NEW] `package.json`, `angular.json`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.spec.json`
Gerados via `npx @angular/cli@19 new teste-mirante --directory . --standalone --style=scss --routing=true --skip-git` (preservando `.gitignore`, `README.md`, `GEMINI.md`, `BACKLOG.md` e `ImplementationPlans/`).

### Estrutura de Pastas (`src/app/`)
#### [NEW] `src/app/core/models/.gitkeep`
#### [NEW] `src/app/core/services/.gitkeep`
#### [NEW] `src/app/layouts/.gitkeep`
#### [NEW] `src/app/pages/.gitkeep`
#### [NEW] `src/app/shared/components/.gitkeep`
#### [NEW] `src/app/shared/directives/.gitkeep`
#### [NEW] `src/app/shared/pipes/.gitkeep`
#### [NEW] `src/app/shared/validators/.gitkeep`

### Design System (`src/styles/`)
#### [NEW] `src/styles/_variables.scss`
Tokens de cores verde-petróleo (`--color-primary`, `--color-primary-dark`, `--color-table-header`, `--color-surface`, `--color-bg`, `--color-border`, `--color-text`, `--color-danger`, etc.), espaçamentos, raios de borda, sombras e breakpoints.
#### [NEW] `src/styles/_typography.scss`
Configuração de tipografia base (`Inter` / system-ui fallback), escalas de título, labels e textos de tabela/formulário.
#### [MODIFY] `src/styles.scss`
Importação dos parciais `_variables.scss` e `_typography.scss`, reset base, classes utilitárias globais de foco/acessibilidade e estilos base de botões/inputs.
#### [MODIFY] `src/index.html`
Idioma `pt-BR`, título `"Outros Créditos/Débitos — Contábil"` e fonte `Inter` (Google Fonts com fallback).

---

## Plano de Verificação
- Executar `npx ng build` e confirmar compilação sem erros ou warnings críticos.
- Executar `npx ng test --watch=false --browsers=ChromeHeadless` para validar que a suíte de testes unitários está configurada e passando desde a Fase 1.
- Verificar no `package.json` se a versão do Angular (`19.x`) e TypeScript (`5.4+`) atendem aos requisitos.
- Registrar o roteiro passo a passo e o resultado dos testes em `Teste/FASE1_setup_angular.md`.
- Atualizar `README.md` com os comandos reais de instalação e execução (`npm install` / `ng serve` / `ng test`).

