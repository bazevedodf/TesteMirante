# FASE 2 — Modelos TypeScript (`core/models/`) e Massa de Dados Mock
> Data: 01/12/2026 · Status: Concluído · Objetivo: Definir as interfaces TypeScript com tipagem explícita e criar a massa de dados mock realistas em memória para Lotes, Lançamentos, Contas Correntes e Domínios (Histórico, PA, Instituições).

---

## Detalhes de Revisão (User Review Required)
> [!IMPORTANT]
> - **Tipagem Explícita:** Todos os modelos terão tipos estritos (union types para situações, interfaces separadas para entidade, filtro e paginação), sem uso de `any`.
> - **Fidelidade às Imagens de Referência:**
>   - Lote de exemplo `ID 2` (`26/04/2026`, `R$ 1.000,00`, `gearqc0300_00`, `Aberto`) e conta corrente `44444` (`Ana Paula Costa`) presentes nos dados iniciais.
>   - Massa de **15 lotes** variados (`Aberto`, `Enviado`, `Confirmado`) para exercitar paginação (ex.: 5 ou 10 por página), seleção múltipla e filtros por faixa (`De/Até`).

### Análise de Impacto (Obrigatória)
- **Prós:**
  - Contrato único e tipado entre `core/services/` e os componentes das Telas 1 e 2.
  - Massa de dados realista facilita validar paginação, filtros de faixa e regras de negócio (ex.: habilitar `Alterar`/`Excluir`/`Visualizar` com 1 lote selecionado).
- **Contras:**
  - Alterações futuras de campos exigem atualização coordenada entre interfaces, mock e componentes.
- **Impacto Arquitetural:**
  - Cria os arquivos base em `Front-End/src/app/core/models/` e `Front-End/src/app/core/mocks/` que alimentarão a camada de serviços RxJS na Fase 3.

---

## Questões em Aberto
> [!WARNING]
> 1. A estrutura dos modelos (`Lote`, `Lancamento`, `FiltroLote`, `ContaCorrente`, `Paginacao`) e a massa de dados mock propostas estão aprovadas para iniciarmos o desenvolvimento da Fase 2?

---

## Alterações Propostas

### Modelos (`Front-End/src/app/core/models/`)
#### [NEW] `Lote.ts`
`SituacaoLote`, `Lote`, `FiltroLote`
#### [NEW] `Lancamento.ts`
`SituacaoLancamento`, `Lancamento`, `LancamentoFormPayload`
#### [NEW] `ContaCorrente.ts`
`ContaCorrente`, `HistoricoOption`, `PaOption`, `InstituicaoOption`
#### [NEW] `Paginacao.ts`
`PaginacaoRequest`, `PaginacaoResponse<T>`
#### [NEW] `index.ts`
Barrel file reexportando todos os modelos.

### Dados Mock (`Front-End/src/app/core/mocks/`)
#### [NEW] `dados-contabeis.mock.ts`
Catálogos (`INSTITUIÇÕES`, `HISTÓRICOS`, `PAS`, `CONTAS_CORRENTES`) e lista inicial de `LOTES_MOCK` com lançamentos associados.
#### [NEW] `dados-contabeis.mock.spec.ts`
Testes unitários garantindo consistência dos dados mock (IDs únicos, `quantLancamentos` e totais coerentes, contas válidas).

---

## Plano de Verificação
- Executar `npx ng build` (zero erros de TypeScript/compilação).
- Executar `npx ng test --watch=false --browsers=ChromeHeadless` validando os novos testes de integridade do mock.
- Registrar roteiro e resultado em `Teste/FASE2_modelos_mock.md`.

