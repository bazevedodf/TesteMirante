# Outros Créditos/Débitos — Desafio Prático Angular (Mirante Tecnologia)

Aplicação front-end desenvolvida em **Angular 19.2 (Standalone Components)** simulando a modernização de um sistema contábil legado (Adobe Flex → Angular) para o módulo **Outros Créditos/Débitos**.

---

## 🛠️ Stack & Versões

- **Angular:** `^19.2.0` (Standalone Components, Signals, `computed`, `effect`, `@if` / `@for`)
- **TypeScript:** `~5.7.2` (tipagem estrita sem `any`)
- **RxJS:** `~7.8.0` (`Observable`, `of`, `delay`, `throwError`, `debounceTime`, `distinctUntilChanged`)
- **Estilização:** SCSS Vanilla (Mobile-First) com Design Tokens via CSS Custom Properties em paleta verde-petróleo
- **Testes Unitários:** Jasmine + Karma (`56 specs` cobrindo mocks, serviços, validadores, diretiva, pipes e componentes)

---

## 🚀 Como Instalar e Executar

### Pré-requisitos
- Node.js (v18+ recomendado) e npm

### Passo a passo
1. Acesse a pasta do projeto Angular:
   ```bash
   cd Front-End
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npx ng serve
   ```
4. Acesse no navegador: `http://localhost:4200`

### Outros Comandos Úteis (dentro de `Front-End/`)
- **Build de produção:** `npx ng build`
- **Testes unitários:** `npx ng test --watch=false --browsers=ChromeHeadless`

---

## 🎯 Funcionalidades Implementadas

### Tela 1 — Consulta de Lotes (`Outros Créditos/Débitos`)
- **Shell da Aplicação:** Menu lateral `Contábil` (fixo no desktop, *drawer* responsivo no mobile), título `"Outros Créditos/Débitos"` e breadcrumb `Início > Outros Créditos/Débitos`.
- **Painel de Filtros Recolhível (`ReactiveFormsModule`):**
  - `Instituição Resp.`, `Instituição`, `Situação Lote` (`TODAS`, `Aberto`, `Enviado`, `Confirmado`), `ID Lote` (`De/Até`), `Valor Lote` (`De/Até` com máscara pt-BR) e `Data Entrada` (`De/Até` com validação de data real e faixa).
  - Validador customizado de grupo (`faixaDeAteValidator`) e validador de data (`dataValidaValidator`).
- **Barra de Ações:** `CONFIRMAR`, `ENVIAR`, `VISUALIZAR JUSTIFICATIVA`, `INCLUIR`, `ALTERAR`, `EXCLUIR` e `VISUALIZAR`.
  - `INCLUIR`, `ALTERAR`, `EXCLUIR`, `VISUALIZAR` e `VISUALIZAR JUSTIFICATIVA` ficam habilitados **apenas quando exatamente 1 lote** estiver selecionado.
- **Tabela de Resultados & Paginação:** Exibida após acionar `Pesquisar`, com checkbox individual e "selecionar todos", formatação monetária e de datas em `pt-BR` (`MoedaBrPipe` e `DataBrPipe`) e paginação (`«`, `<`, páginas, `>`, `»`).

### Tela 2 — Grade de Lançamentos e Modal `"Incluir Lançamento"`
- **Grade de Lançamentos do Lote:** Exibe resumo do lote e lançamentos associados com ações `DUPLICAR`, `VISUALIZAR`, `INCLUIR`, `ALTERAR` e `EXCLUIR`.
- **Modal `"Incluir Lançamento"`:**
  - **Conta Corrente \*:** busca via botão de lupa e `debounceTime(400)`, exibindo o nome do titular ao lado ou erro para conta inexistente/encerrada.
  - **Valor \*:** diretiva de máscara monetária BRL (`appBrlCurrencyMask`) mantendo `number` no `FormControl` e validação `> 0`.
  - **Histórico \***, **Estorno**, **Documento \***, **Descrição**, **Situação** (`"Pendente"` somente leitura) e **PA \*** (Documento CSC).
  - Acessibilidade: `role="dialog"`, `aria-modal="true"`, `aria-labelledby` e fechamento com `Esc`.

---

## 🏗️ Decisões Técnicas e Arquitetura

- **Smart & Dumb Components:**
  - `pages/consulta-lotes/` atua como **Smart Component**, comunicando-se com `LoteService` e `DominioService` e gerenciando estado via **Signals**.
  - `shared/components/` contém **Dumb Components** desacoplados (`input()` / `output()`), organizados obrigatoriamente em 3 arquivos (`.ts`, `.html`, `.scss` + `.spec.ts`).
- **RxJS + Signals:** Camada de serviço retorna `Observables` (`of` + `delay` e `throwError`) simulando latência e erros de API; componentes usam `signal()` e `computed()` para reatividade síncrona na interface.
- **Dados de Teste Rápido (Mock em Memória):**
  - **Lotes iniciais:** 12 lotes (IDs `2` a `13`) entre `Aberto`, `Enviado` e `Confirmado` (ex.: Lote `#2`, `R$ 1.000,00`, `Aberto`).
  - **Contas Correntes:** `44444` (`Ana Paula Costa`), `10203` (`Carlos Eduardo Silva`), `20405` (`Mariana Oliveira Santos`), `30506` (`Rafael Henrique Souza`), `55667` (`Fernanda Lima Pereira`), `77889` (`João Pedro Almeida`) e `99999` (conta encerrada para teste de erro).

---

## 📁 Estrutura de Pastas

```text
TesteMirante/
├── Front-End/                   # Aplicação Angular 19.2
│   └── src/
│       ├── app/
│       │   ├── core/            # models/, mocks/, services/
│       │   ├── layouts/         # shell-layout/
│       │   ├── pages/           # consulta-lotes/
│       │   └── shared/          # components/, directives/, pipes/, validators/
│       └── styles/              # Design System verde-petróleo (_variables.scss, _typography.scss)
├── ImplementationPlans/         # Planos por fase e checklist task.md
├── Mockups/                     # Protótipos visuais das fases de UI
├── Teste/                       # Roteiros e evidências de teste por fase
├── BACKLOG.md                   # Controle de fases e datas
└── GEMINI.md                    # Padrões e protocolo de desenvolvimento
```
