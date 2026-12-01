# FASE 7 — Tela 2: Modal "Incluir Lançamento" e Grade de Lançamentos do Lote
> Data: 01/12/2026 · Status: Concluído · Objetivo: Construir a Tela 2 (manutenção de Lote e Grade de Lançamentos + Modal "Incluir Lançamento" sobreposto) conforme a Imagem 1, com Reactive Forms, busca de Conta Corrente com lupa, máscara BRL e operações em memória via `LoteService` e `DominioService`.

---

## Detalhes de Revisão (User Review Required)
> [!IMPORTANT]
> - **Fluxo Fiel à Imagem 1:**
>   - Na Tela 1, acionar **INCLUIR** cria um novo lote em memória e abre a visão de **Lote / Grade de Lançamentos** (podendo já incluir lançamentos).
>   - Acionar **ALTERAR** ou **VISUALIZAR** com 1 lote selecionado abre esse lote na visão de **Lote / Grade de Lançamentos** (em modo edição ou leitura).
>   - Sobre essa visão, o botão **INCLUIR** (ou **ALTERAR** / **VISUALIZAR**) abre o **Modal "INCLUIR LANÇAMENTO"** centralizado.
> - **Modal "Incluir Lançamento" (`shared/components/lancamento-modal/`):**
>   - Seção **Conta Corrente**: `Conta Corrente *` com botão de lupa (e busca reativa) exibindo o **nome do titular** ao lado, `Valor *` (máscara BRL, obrigatório, `> 0`), `Histórico *` (select), `Estorno` (checkbox), `Documento *`, `Descrição` (textarea), `Situação` (somente leitura: `"Pendente"`).
>   - Seção **Documento CSC**: `PA *` (select).
>   - Acessibilidade: `role="dialog"`, `aria-modal="true"`, fechamento via tecla `Esc`.
> - **Grade de Lançamentos (`shared/components/lote-lancamentos/`):**
>   - Exibe dados do Lote + tabela de lançamentos + botões `DUPLICAR`, `VISUALIZAR`, `INCLUIR`, `ALTERAR`, `EXCLUIR`.

### Análise de Impacto (Obrigatória)
- **Prós:**
  - Entrega 100% dos requisitos funcionais da Tela 2 e todas as ações da barra principal da Tela 1.
  - Reaproveita `BrlCurrencyMaskDirective`, `MoedaBrPipe` e `DataBrPipe` já testados.
  - Mantém separação Smart (`ConsultaLotesPageComponent` gerenciando `LoteService`/`DominioService`) vs Dumb (`LoteLancamentosComponent` e `LancamentoModalComponent`).
- **Contras:**
  - Adiciona gerenciamento de múltiplos overlays (visão do Lote + Modal de Lançamento), exigindo controle cuidadoso de foco e tecla `Esc`.
- **Impacto Arquitetural:**
  - Completa o ciclo ponta a ponta de Lotes e Lançamentos em memória.

---

## Questões em Aberto
> [!WARNING]
> 1. O plano da Fase 7 (`FASE7_modal_lancamento.md`) está aprovado para seguirmos para o **Passo 2 — Design** (mockup visual)?

---

## Alterações Propostas

### Componentes (`Front-End/src/app/shared/components/`)
#### [NEW] `lancamento-modal/` (`.ts`, `.html`, `.scss`, `.spec.ts`)
Modal reativo para Incluir / Alterar / Visualizar lançamento com busca de conta corrente por lupa.
#### [NEW] `lote-lancamentos/` (`.ts`, `.html`, `.scss`, `.spec.ts`)
Painel de detalhes do lote e grade de lançamentos com ações `Duplicar`, `Visualizar`, `Incluir`, `Alterar` e `Excluir`.

### Integração na Página (`Front-End/src/app/pages/consulta-lotes/`)
#### [MODIFY] `consulta-lotes.page.ts`, `.html`, `.scss`, `.spec.ts`
Conecta os botões `Incluir`, `Alterar` e `Visualizar` ao `LoteLancamentosComponent` e ao `LancamentoModalComponent`.

---

## Plano de Verificação
- Executar `npx ng build`.
- Executar `npx ng test --watch=false --browsers=ChromeHeadless` cobrindo `LancamentoModalComponent`, `LoteLancamentosComponent` e `ConsultaLotesPageComponent`.
- Validar fluxo completo no navegador (`http://localhost:4200/`) e registrar em `Teste/FASE7_modal_lancamento.md`.

