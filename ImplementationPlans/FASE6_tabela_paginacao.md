# FASE 6 — Tela 1: Barra de Ações, Tabela de Resultados e Paginação
> Data: 01/12/2026 · Status: Concluído · Objetivo: Completar a Tela 1 (Consulta de Lotes) com pipes pt-BR, barra de ações com habilitação condicional, tabela de resultados com seleção individual/total e paginação.

---

## Detalhes de Revisão (User Review Required)
> [!IMPORTANT]
> - **Pipes pt-BR (`shared/pipes/`):**
>   - `MoedaBrPipe` (`moedaBr`): formata valores numéricos em pt-BR (`1.000,00`).
>   - `DataBrPipe` (`dataBr`): formata `YYYY-MM-DD` em `DD/MM/YYYY` e `YYYY-MM-DDTHH:mm:ss` em `DD/MM/YYYY, HH:mm:ss`.
> - **Regra de Habilitação dos Botões:** `Alterar`, `Excluir` e `Visualizar` ficam habilitados **apenas quando exatamente 1 lote estiver selecionado** (`selecionadosIds().length === 1`). `Incluir` fica sempre habilitado com destaque primário verde-petróleo.
> - **Dumb Components (3 arquivos obrigatórios cada):** `barra-acoes-lote`, `tabela-lotes` e `paginacao` recebem dados via `input()` e emitem eventos via `output()`, sem acessar serviços diretamente.

### Análise de Impacto (Obrigatória)
- **Prós:**
  - Finaliza toda a experiência visual e funcional da Tela 1 conforme a Imagem 2.
  - Pipes dedicados garantem formatação pt-BR consistente e reutilizável na Fase 7.
  - Signals (`computed`) gerenciam seleção e estado dos botões de forma declarativa.
- **Contras:**
  - Os botões `Incluir`, `Alterar` e `Visualizar` abrirão o fluxo completo de Lançamentos/Modal na Fase 7 (nesta fase disparam feedback ou preparam a seleção).
- **Impacto Arquitetural:**
  - Substitui o bloco provisório de status da `ConsultaLotesPageComponent` pelos componentes reais de Barra de Ações, Tabela e Paginação.

---

## Questões em Aberto
> [!WARNING]
> 1. O plano da Fase 6 (`FASE6_tabela_paginacao.md`) está aprovado para seguirmos para o **Passo 2 — Design**?

---

## Alterações Propostas

### Pipes (`Front-End/src/app/shared/pipes/`)
#### [NEW] `moeda-br.pipe.ts` e `.spec.ts`
#### [NEW] `data-br.pipe.ts` e `.spec.ts`

### Componentes (`Front-End/src/app/shared/components/`)
#### [NEW] `barra-acoes-lote/` (`.ts`, `.html`, `.scss`, `.spec.ts`)
#### [NEW] `tabela-lotes/` (`.ts`, `.html`, `.scss`, `.spec.ts`)
#### [NEW] `paginacao/` (`.ts`, `.html`, `.scss`, `.spec.ts`)

### Integração na Página (`Front-End/src/app/pages/consulta-lotes/`)
#### [MODIFY] `consulta-lotes.page.ts`, `.html`, `.scss`, `.spec.ts`

---

## Plano de Verificação
- Executar `npx ng build`.
- Executar `npx ng test --watch=false --browsers=ChromeHeadless` cobrindo pipes, barra de ações, tabela, paginação e página de consulta.
- Validar no servidor `http://localhost:4200/` e registrar em `Teste/FASE6_tabela_paginacao.md`.

