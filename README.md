# Outros Créditos/Débitos — Desafio Prático Angular (Mirante Tecnologia)

Aplicação front-end desenvolvida em **Angular 17+ (Standalone Components)** simulando a modernização de um sistema contábil legado (Adobe Flex → Angular) para o módulo **Outros Créditos/Débitos**.

> ⚠️ **Status do Projeto:** Em desenvolvimento incremental (Fase 0 concluída — governança e estrutura inicial).

---

## 🎯 Escopo Funcional

- **Tela 1 — Consulta de Lotes (`Outros Créditos/Débitos`):**
  - Cabeçalho com título, breadcrumb e menu lateral (`Contábil`).
  - Painel de filtros recolhível com `Reactive Forms` e validador customizado de faixas (`De` / `Até`).
  - Barra de ações (`Confirmar`, `Enviar`, `Visualizar Justificativa`, `Incluir`, `Alterar`, `Excluir`, `Visualizar`) com habilitação condicional por seleção.
  - Tabela de resultados com seleção individual/total, formatação monetária/data em `pt-BR` e paginação.
- **Tela 2 — Modal "Incluir Lançamento" e Lançamentos do Lote:**
  - Busca de Conta Corrente com exibição do titular.
  - Validações reativas para valores, histórico, documento, PA e situação inicial `"Pendente"`.
  - Operações em memória (`Incluir`, `Alterar`, `Excluir`, `Visualizar`, `Duplicar`) simuladas via RxJS (`of` + `delay`).

---

## 🛠️ Stack & Arquitetura

- **Angular 17+** (Standalone Components, Signals, `@if` / `@for`)
- **TypeScript 5.4+**
- **SCSS** com Design Tokens em paleta verde-petróleo
- **Reactive Forms** + validadores customizados
- **RxJS** para simulação de camada de API em memória

---

## 🚀 Como Executar

*(As instruções completas de instalação e execução via `npm install` / `ng serve` serão atualizadas assim que o setup do projeto Angular for concluído na Fase 1.)*

---

## 📚 Documentação de Apoio

- [BACKLOG.md](./BACKLOG.md) — Controle de fases e datas de entrega
- [GEMINI.md](./GEMINI.md) — Padrões de arquitetura e protocolo de desenvolvimento
