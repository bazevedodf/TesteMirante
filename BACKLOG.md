# BACKLOG — Desafio Prático Angular (Mirante Tecnologia)

> Controle de fases, entregas e datas de execução do projeto **Outros Créditos/Débitos**.
> Última atualização: 01/12/2026.

---

## 📊 Status Geral

| Fase | Descrição | Status | Data Início | Data Conclusão |
|---|---|---|---|---|
| **Fase 0** | Governança, Estrutura Inicial, `GEMINI.md`, `BACKLOG.md` e `README.md` | ✅ Concluída | 01/12/2026 | 01/12/2026 |
| **Fase 1** | Setup do Ambiente, Projeto Angular 17+ Standalone e Design System | ✅ Concluída | 01/12/2026 | 01/12/2026 |
| **Fase 2** | Modelos TypeScript (`core/models/`) e Massa de Dados Mock | ✅ Concluída | 01/12/2026 | 01/12/2026 |
| **Fase 3** | Camada de Serviços RxJS (`core/services/`) | ✅ Concluída | 01/12/2026 | 01/12/2026 |
| **Fase 4** | Layout Base e Cabeçalho (`layouts/`) | ✅ Concluída | 01/12/2026 | 01/12/2026 |
| **Fase 5** | Tela 1 — Painel de Filtros Recolhível (`ReactiveForms` + Validador Customizado) | ✅ Concluída | 01/12/2026 | 01/12/2026 |
| **Fase 6** | Tela 1 — Barra de Ações, Tabela de Resultados e Paginação | ✅ Concluída | 01/12/2026 | 01/12/2026 |
| **Fase 7** | Tela 2 — Modal "Incluir Lançamento" e Grade de Lançamentos do Lote | ✅ Concluída | 01/12/2026 | 01/12/2026 |
| **Fase 8** | Qualidade, Testes Unitários, Acessibilidade e Documentação Final | ✅ Concluída | 01/12/2026 | 01/12/2026 |
| **Fase 9** | Evolução Tela 2 — Documento CSC Completo, Pesquisa Evento, Anexos e Rodapé | ✅ Concluída | 02/12/2026 | 02/12/2026 |

---

## 📋 Detalhamento das Fases

### Fase 0 — Governança & Estrutura Inicial
- [x] Inicializar repositório Git e conectar remote `origin` (`TesteMirante.git`) — `01/12/2026`
- [x] Consolidar padrões Front-End (NomadeCore) e **Antigravity Agency Workflow** no [GEMINI.md](file:///g:/Projetos/TesteMirante/GEMINI.md) — `01/12/2026`
- [x] Criar `.gitignore`, `ImplementationPlans/task.md`, `BACKLOG.md` e `README.md` inicial — `01/12/2026`

### Fase 1 — Setup do Ambiente, Projeto Angular e Design System
- [x] Verificar Node.js, npm e Angular CLI — `01/12/2026`
- [x] Criar aplicação Angular 19 (Standalone Components + SCSS) em `Front-End/` — `01/12/2026`
- [x] Estruturar pastas (`core/`, `layouts/`, `pages/`, `shared/`, `styles/`) — `01/12/2026`
- [x] Configurar Design Tokens em tons de verde-petróleo (`_variables.scss`, `_typography.scss`, `styles.scss`) e validar build/testes (`Teste/FASE1_setup_angular.md`) — `01/12/2026`

### Fase 2 — Modelos e Dados Mock
- [x] Criar interfaces TypeScript (`Lote`, `Lancamento`, `FiltroLote`, `ContaCorrente`, `Historico`, `PA`, `Paginacao`) — `01/12/2026`
- [x] Criar massa de dados mock realistas em memória e testes unitários (`Teste/FASE2_modelos_mock.md`) — `01/12/2026`

### Fase 3 — Camada de Serviços (RxJS)
- [x] Implementar serviço de Lotes e Lançamentos com `Observables` (`of` + `delay`) — `01/12/2026`
- [x] Implementar filtragem, paginação, busca de Conta Corrente, ações em memória e testes (`Teste/FASE3_servicos_rxjs.md`) — `01/12/2026`

### Fase 4 — Layout Base e Cabeçalho
- [x] Criar shell da aplicação com sidebar (`Contábil`), header `"Outros Créditos/Débitos"`, breadcrumb, mockup (`Mockups/FASE4_layout_base.jpg`) e testes (`Teste/FASE4_layout_base.md`) — `01/12/2026`

### Fase 5 — Tela 1: Painel de Filtros Recolhível
- [x] Implementar componente de filtros (`ReactiveFormsModule`) com expandir/recolher e refino visual da sidebar/header — `01/12/2026`
- [x] Implementar validador customizado para faixas `De / Até`, máscara BRL e testes (`Teste/FASE5_filtros_lote.md`) — `01/12/2026`

### Fase 6 — Tela 1: Barra de Ações, Tabela e Paginação
- [x] Implementar barra de ações com habilitação condicional (`Alterar`, `Excluir`, `Visualizar`) — `01/12/2026`
- [x] Implementar tabela com checkbox individual/total e formatação pt-BR (`MoedaBrPipe`, `DataBrPipe`) — `01/12/2026`
- [x] Implementar paginação (`<<`, `<`, página, `>`, `>>`) e testes (`Teste/FASE6_tabela_paginacao.md`) — `01/12/2026`

### Fase 7 — Tela 2: Modal "Incluir Lançamento" e Grade de Lançamentos
- [x] Implementar fluxo/grade de lançamentos do lote (`Visualizar`, `Incluir`, `Alterar`, `Excluir`, `Duplicar`) — `01/12/2026`
- [x] Implementar modal `"Incluir Lançamento"` com busca de Conta Corrente (lupa + debounce + titular), máscara BRL e validações reativas — `01/12/2026`
- [x] Integrar ações principais da barra (`Confirmar`, `Enviar`, `Visualizar Justificativa`, `Incluir`, `Alterar`, `Visualizar`) e testes (`Teste/FASE7_modal_lancamento.md`) — `01/12/2026`

### Fase 8 — Qualidade, Testes e Entrega Final
- [x] Loading state, tratamento de erro simulado e acessibilidade básica (`aria-*`, teclado) — `01/12/2026`
- [x] Testes unitários (serviços, validadores, diretiva, pipes e componentes — `56/56`) — `01/12/2026`
- [x] Build sem warnings, revisão final, `README.md` completo e evidência (`Teste/FASE8_entrega_final.md`) — `01/12/2026`

