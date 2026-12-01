# FASE 5 — Tela 1: Painel de Filtros Recolhível (`ReactiveForms` + Validador Customizado)
> Data: 01/12/2026 · Status: Concluído · Objetivo: Implementar o painel de filtros recolhível com Reactive Forms, validador customizado de faixas (`De/Até`), diretiva de máscara monetária BRL e integração inicial na `ConsultaLotesPageComponent`.

---

## Detalhes de Revisão (User Review Required)
> [!IMPORTANT]
> - **Validador Customizado (`shared/validators/faixa-valores.validator.ts`):** Garante que, quando preenchidos ambos os limites (`De` e `Até`), `De <= Até` nas três faixas (`ID Lote`, `Valor Lote` e `Data Entrada`), exibindo mensagem clara de erro na UI.
> - **Diretiva de Máscara BRL (`shared/directives/brl-currency-mask.directive.ts`):** Implementa `ControlValueAccessor` para exibir o valor formatado em pt-BR (`1.000,00`) enquanto mantém `number | null` no `FormControl` (será reutilizada também no Modal da Fase 7).
> - **Dumb Component (`shared/components/filtros-lote/`):** Recebe `instituicoes` e `carregando` via `input()` e emite `pesquisar` (`FiltroLote`) via `output()`, sem injetar serviços diretamente.

### Análise de Impacto (Obrigatória)
- **Prós:**
  - Cumpre os requisitos de **Reactive Forms**, **validador customizado** e **máscara BRL (`number` no `FormControl`)** com código reutilizável.
  - Componente `filtros-lote` isolado e fácil de testar.
- **Contras:**
  - `ControlValueAccessor` na máscara BRL requer testes dedicados para digitação, limpeza e reset do formulário.
- **Impacto Arquitetural:**
  - Conecta `ConsultaLotesPageComponent` ao `DominioService` e `LoteService` com Signals (`carregando`, `erro`, `totalEncontrado`), preparando o terreno para a Tabela e Paginação na Fase 6.

---

## Questões em Aberto
> [!WARNING]
> 1. O plano da Fase 5 (`FASE5_filtros_lote.md`) está aprovado para seguirmos para o **Passo 2 — Design**?

---

## Alterações Propostas

### Validadores e Diretivas (`Front-End/src/app/shared/`)
#### [NEW] `validators/faixa-valores.validator.ts` e `.spec.ts`
Validador de grupo reutilizável para faixas `De / Até` (numéricas e datas).
#### [NEW] `directives/brl-currency-mask.directive.ts` e `.spec.ts`
Diretiva `appBrlCurrencyMask` (`ControlValueAccessor`) mantendo `number | null` no `FormControl`.

### Componente de Filtros (`Front-End/src/app/shared/components/filtros-lote/`)
#### [NEW] `filtros-lote.component.ts`, `.html`, `.scss`, `.spec.ts`
Painel recolhível Mobile-First com 2 colunas no desktop e todos os campos da Imagem 2.

### Integração na Página (`Front-End/src/app/pages/consulta-lotes/`)
#### [MODIFY] `consulta-lotes.page.ts`, `.html`, `.scss`, `.spec.ts`
Integração inicial com `DominioService` e `LoteService` via RxJS + Signals.

---

## Plano de Verificação
- Executar `npx ng build`.
- Executar `npx ng test --watch=false --browsers=ChromeHeadless` cobrindo validador, diretiva BRL, `FiltrosLoteComponent` e `ConsultaLotesPageComponent`.
- Registrar roteiro e resultados em `Teste/FASE5_filtros_lote.md`.

