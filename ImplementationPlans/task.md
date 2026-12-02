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

## Fase 2 — Modelos e Dados Mock
- [x] Aguardar aprovação do plano (`ImplementationPlans/FASE2_modelos_mock.md`)
- [x] Criar `core/models/` (`Lote.ts`, `Lancamento.ts`, `ContaCorrente.ts`, `Paginacao.ts`, `index.ts`)
- [x] Criar `core/mocks/dados-contabeis.mock.ts` e `dados-contabeis.mock.spec.ts`
- [x] Validar `npx ng build`, `npx ng test --watch=false --browsers=ChromeHeadless` e registrar em `Teste/FASE2_modelos_mock.md`
- [x] Atualizar `BACKLOG.md`
- [x] Realizar commit incremental da Fase 2 (`feat(models): adiciona modelos TypeScript e massa de dados mock`)

## Fase 3 — Camada de Serviços RxJS
- [x] Aguardar aprovação do plano (`ImplementationPlans/FASE3_servicos_rxjs.md`)
- [x] Criar `core/services/dominio.service.ts` e `dominio.service.spec.ts`
- [x] Criar `core/services/lote.service.ts` e `lote.service.spec.ts`
- [x] Validar `npx ng build`, `npx ng test --watch=false --browsers=ChromeHeadless` e registrar em `Teste/FASE3_servicos_rxjs.md`
- [x] Atualizar `BACKLOG.md`
- [x] Realizar commit incremental da Fase 3 (`feat(services): implementa LoteService e DominioService com RxJS`)

## Fase 4 — Layout Base e Cabeçalho
- [x] Aguardar aprovação do plano (`ImplementationPlans/FASE4_layout_base.md`)
- [x] Criar `layouts/shell-layout/` (`.ts`, `.html`, `.scss`, `.spec.ts`)
- [x] Criar `pages/consulta-lotes/` (`.ts`, `.html`, `.scss`, `.spec.ts`)
- [x] Atualizar `app.routes.ts` e `app.component.*`
- [x] Validar `npx ng build`, `npx ng test --watch=false --browsers=ChromeHeadless`, revisão no navegador e registrar em `Teste/FASE4_layout_base.md`
- [x] Atualizar `BACKLOG.md`
- [x] Realizar commit incremental da Fase 4 (`feat(layout): implementa ShellLayoutComponent e rota inicial ConsultaLotes`)

## Fase 5 — Tela 1: Painel de Filtros Recolhível
- [x] Aguardar aprovação do plano (`ImplementationPlans/FASE5_filtros_lote.md`) e mockup (Passo 2)
- [x] Refinar sidebar e header no `layouts/shell-layout/` conforme mockup
- [x] Criar `shared/validators/faixa-valores.validator.ts` e `.spec.ts`
- [x] Criar `shared/directives/brl-currency-mask.directive.ts` e `.spec.ts`
- [x] Criar `shared/components/filtros-lote/` (`.ts`, `.html`, `.scss`, `.spec.ts`)
- [x] Integrar filtros na `pages/consulta-lotes/`
- [x] Validar `npx ng build`, `npx ng test --watch=false --browsers=ChromeHeadless` e registrar em `Teste/FASE5_filtros_lote.md`
- [x] Atualizar `BACKLOG.md`
- [x] Realizar commit incremental da Fase 5 (`feat(filtros): implementa painel de filtros recolhivel, validador de faixas e mascara BRL`)

## Fase 6 — Tela 1: Barra de Ações, Tabela e Paginação
- [x] Aguardar aprovação do plano (`ImplementationPlans/FASE6_tabela_paginacao.md`) e mockup (Passo 2)
- [x] Criar pipes pt-BR (`moeda-br.pipe.ts`, `data-br.pipe.ts` + `.spec.ts`)
- [x] Criar `shared/components/barra-acoes-lote/` (`.ts`, `.html`, `.scss`, `.spec.ts`)
- [x] Criar `shared/components/tabela-lotes/` (`.ts`, `.html`, `.scss`, `.spec.ts`)
- [x] Criar `shared/components/paginacao/` (`.ts`, `.html`, `.scss`, `.spec.ts`)
- [x] Integrar na `pages/consulta-lotes/`
- [x] Validar `npx ng build`, `npx ng test --watch=false --browsers=ChromeHeadless` e registrar em `Teste/FASE6_tabela_paginacao.md`
- [x] Atualizar `BACKLOG.md`
- [x] Realizar commit incremental da Fase 6 (`feat(tabela): implementa barra de acoes, tabela de lotes, pipes pt-BR e paginacao`)

## Fase 7 — Tela 2: Modal "Incluir Lançamento" e Grade de Lançamentos
- [x] Aguardar aprovação do plano (`ImplementationPlans/FASE7_modal_lancamento.md`) e mockup (Passo 2)
- [x] Criar `shared/components/lancamento-modal/` (`.ts`, `.html`, `.scss`, `.spec.ts`)
- [x] Criar `shared/components/lote-lancamentos/` (`.ts`, `.html`, `.scss`, `.spec.ts`)
- [x] Integrar fluxo completo na `pages/consulta-lotes/`
- [x] Validar `npx ng build`, `npx ng test --watch=false --browsers=ChromeHeadless` e registrar em `Teste/FASE7_modal_lancamento.md`
- [x] Atualizar `BACKLOG.md`
- [x] Realizar commit incremental da Fase 7 (`feat(lancamentos): implementa grade de lancamentos do lote e modal Incluir Lancamento`)

## Fase 8 — Qualidade, Revisão Final e Entrega
- [x] Aguardar aprovação do plano (`ImplementationPlans/FASE8_entrega_final.md`)
- [x] Otimizar `lancamento-modal.component.scss` para eliminar warning de budget e remover `.gitkeep` obsoletos
- [x] Atualizar `README.md` definitivo
- [x] Validar `npx ng build` (zero warnings), `npx ng test --watch=false --browsers=ChromeHeadless` e registrar em `Teste/FASE8_entrega_final.md`
- [x] Atualizar `BACKLOG.md`
- [x] Realizar commit incremental final da Fase 8 (`docs: finaliza README, otimiza estilos e conclui entrega da Fase 8`)

## Fase 9 — Evolução Tela 2 (Conforme Prints Completos)
- [x] Aguardar aprovação do plano (`ImplementationPlans/FASE9_evolucao_tela2.md`)
- [x] Parte 1: Modelos (`EventoContabil`, `AnexoLancamento`), Mock e `DominioService.pesquisarEventos` + testes
- [x] Parte 2: `Documento CSC` completo + `PesquisaEventoModalComponent` (3 arquivos + `.spec.ts`)
- [x] Parte 3: Seção `Anexo` + `Manter dados na tela` + botões `INCLUIR`/`FECHAR` + testes
- [x] Validar `npx ng build`, `npx ng test --watch=false --browsers=ChromeHeadless` e registrar em `Teste/FASE9_evolucao_tela2.md`
- [x] Atualizar `BACKLOG.md`
- [x] Realizar commit incremental da Fase 9 (`feat(tela2): adiciona Documento CSC completo, Pesquisa Evento, Anexos e Manter dados na tela`)
