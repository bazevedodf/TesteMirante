# GEMINI.md — Desafio Prático Angular (Mirante Tecnologia)

> Documento de contexto persistente, padrões de desenvolvimento Front-End (baseados no projeto **NomadeCore**) e protocolo oficial **Antigravity Agency Workflow**.

---

## 1. Regras de Trabalho (Acordo com o Usuário)
- **Passo a passo:** Trabalhar **um item por vez**.
- **Aprovação obrigatória:** Nunca avançar para o próximo passo ou executar alterações técnicas sem a autorização explícita do usuário.
- **Commits incrementais:** O desafio avalia histórico de commits incremental (evitar um único commit gigante). Sempre propor/fazer commits ao concluir etapas aprovadas.
- **Pausa Didática (Reforço para Entrevista):** Sempre que implementar recursos-chave (Signals, `@if`/`@for`, RxJS, Reactive Forms, validadores customizados, diretivas, pipes, acessibilidade, testes unitários), fazer uma pausa explicando **o que foi usado**, **como foi usado** e **para que serve**, reforçando o domínio técnico para a apresentação final.
- **Uma pergunta por vez:** Fazer apenas uma pergunta objetiva por vez ao aguardar confirmação do usuário.
- **Idioma:** Comunicação, documentação e commits claros em português.

---

## 2. Contexto do Desafio
- **Empresa:** Mirante Tecnologia — Processo Seletivo (Front-end Angular).
- **Objetivo:** Modernização de sistema legado (Adobe Flex → Angular) do módulo contábil **Outros Créditos/Débitos**, reconstruindo duas telas reais a partir das imagens de referência.
- **Escopo:** Exclusivamente **front-end** com dados simulados (**mock** em memória / JSON). Sem back-end real, sem autenticação/login e sem banco de dados.

---

## 3. Stack Técnica & Padrões de Pastas (Front-End)

### Stack
| Tecnologia | Versão / Padrão |
|---|---|
| Angular (Standalone Components + Signals + `@if`/`@for`) | 17+ |
| TypeScript | 5.4+ (tipagem explícita) |
| Estilização | SCSS (Vanilla, sem Tailwind) com Design Tokens (CSS Custom Properties) |
| Formulários | `ReactiveFormsModule` (`FormGroup`/`FormBuilder`) + validadores nativos e customizados |
| Assincronismo | RxJS (`Observable`, `of` + `delay`) simulando chamadas de API |

### Estrutura de Pastas (Padrão NomadeCore adaptado para Front-End)

#### Raiz do Repositório
```text
TesteMirante/
├── Front-End/                   # Projeto Angular 19+ (Standalone + SCSS)
│   └── src/
├── ImplementationPlans/         # Planos de implementação (FASE{N}_{descricao}.md) e checklist task.md
├── Teste/                       # Evidências e roteiros passo a passo de teste por fase/tarefa (FASE{N}_{descricao}.md)
├── BACKLOG.md                   # Controle de fases, status e datas de início/conclusão
├── GEMINI.md                    # Contexto persistente, padrões e protocolo oficial
└── README.md                    # Documentação de instalação, execução e decisões técnicas
```

#### Projeto Angular (`Front-End/src/`)
```text
src/
├── app/
│   ├── core/
│   │   ├── models/              # Interfaces TypeScript em PascalCase sem sufixo .model (Lote.ts, Lancamento.ts, ContaCorrente.ts, Paginacao.ts)
│   │   └── services/            # Serviços RxJS (API mock em memória, paginação, filtros, busca de conta)
│   ├── layouts/                 # Shell da aplicação (sidebar "Contábil", header, breadcrumb)
│   ├── pages/                   # Smart Components (ex.: consulta-lotes/)
│   └── shared/
│       ├── components/          # Dumb Components reutilizáveis (3 arquivos obrigatórios)
│       ├── directives/          # Diretivas (ex.: máscara monetária BRL)
│       ├── pipes/               # Pipes customizados (formatação pt-BR quando aplicável)
│       └── validators/          # Validadores customizados de Reactive Forms (ex.: faixa De/Até)
├── assets/
└── styles/                      # Design System em tons de verde-petróleo (_variables.scss, _typography.scss, styles.scss)
```

### Regras de Arquitetura e UI (Padrão NomadeCore)
1. **Mobile-First & Alta Responsividade (Mobile, Tablet e Desktop):** Projetar e estilizar primeiro para telas móveis (`320px–480px`) e escalar de forma fluida para Tablet e Desktop (`min-width`), com alvos de toque adequados e zero overflow horizontal.
2. **Separação UI vs Lógica (Smart & Dumb Components):**
   - `pages/` contém **Smart Components** que se comunicam com `core/services/`.
   - `shared/components/` contém **Dumb Components** que **NUNCA** acessam services globais diretamente — recebem dados via `@Input()` / `input()` e emitem eventos via `@Output()` / `output()`.
3. **Padrão de Componente (3 arquivos obrigatórios):** Cada componente deve ter sua própria pasta com:
   ```text
   nome-componente/
   ├── nome-componente.component.ts
   ├── nome-componente.component.html
   └── nome-componente.component.scss
   ```
   *(Podendo incluir `nome-componente.component.spec.ts` para testes unitários).*
   > ❌ Nunca: HTML inline, CSS inline ou template inline.
4. **Máscara Monetária BRL (`R$`) & Formulários Reativos com Validação:**
   - Campos monetários devem exibir o valor formatado em pt-BR (`1.000,00` / `R$ 0,00`) e manter `number` no `FormControl`.
   - Todo formulário utiliza `ReactiveFormsModule` com validação explícita e feedback visual claro de erro.
5. **Fidelidade ao Design System:** Usar exclusivamente CSS Custom Properties / tokens SCSS (`src/styles/`) — evitar valores hardcoded espalhados pelos componentes.

---

## 4. Regras de Desenvolvimento & Antigravity Agency Workflow (Protocolo Oficial)

> **REGRA INVIOLÁVEL DE EXECUÇÃO:** A IA **NUNCA** pode desenvolver, gerar código ou executar alterações técnicas sem seguir integralmente as **Regras de Desenvolvimento** abaixo e o **Protocolo Oficial (Antigravity Agency Workflow)** em sequência — sem exceções e sem pular etapas.

### Princípios Gerais
- Seguir **SOLID**, **Clean Code** e **Design Patterns** aplicados ao Front-End Angular (Smart & Dumb Components, Facade/Services com Signals e RxJS).
- Evitar duplicação de código.
- **Respostas Diretas & Execução Sob Autorização Explícita:** Toda pergunta deve ser respondida de forma objetiva e transparente. A IA **NUNCA** executa ação, comando ou alteração de código sem autorização prévia e explícita do usuário.
- **Análise de Impacto Obrigatória:** Antes de iniciar qualquer implementação/alteração, apresentar uma análise técnica realista com **prós e contras** e o **impacto arquitetural/funcional**, perguntando explicitamente se o usuário deseja prosseguir.
- **Sincronização de Progresso:** Informar sempre em qual passo do workflow a tarefa está e executar **um passo por vez**.
- **Sincronização de Backlog com Data (`BACKLOG.md`):** Toda vez que uma Fase/Etapa do projeto for iniciada ou concluída, atualizar imediatamente o arquivo `BACKLOG.md` (de forma síncrona), marcando as tarefas com `[x]` ou `[ ]`, registrando obrigatoriamente a **Data da Execução/Conclusão (`DD/MM/AAAA`)** e mantendo a tabela de **Status Geral** (`⏳ Pendente`, `🔄 Em Andamento`, `✅ Concluída`) atualizada.
- **Testes Obrigatórios a Cada Entrega (Fase/Tarefa) + Pasta `Teste/`:** Nenhuma fase ou tarefa pode ser dada como concluída sem antes passar por verificação completa no **Passo 4 — Qualidade** e registrar o roteiro em `Teste/FASE{N}_{descricao}.md`:
  1. **Build (`ng build`)** sem erros;
  2. **Testes unitários (`ng test --watch=false`)** cobrindo os arquivos criados/alterados na própria fase (serviços, validadores, pipes, diretivas e componentes — nunca deixar testes apenas para o final);
  3. **Validação visual e de console no navegador** (quando houver UI), garantindo zero erros no console e responsividade Mobile/Tablet/Desktop;
  4. **Registro em `Teste/FASE{N}_{descricao}.md`** contendo a descrição da fase/tarefa, o passo a passo reproduzível dos testes (automatizados e manuais) e o resultado obtido com data (`DD/MM/AAAA`).
  > ❌ Nunca propor commit ou avançar de fase com build quebrado, testes falhando ou sem o arquivo da fase em `Teste/`.

### Pipeline de Execução (Antigravity Agency Workflow)

| Passo | Papel | Entregável | Aprovação |
|---|---|---|---|
| **Passo 1 — Planejamento** | 🧠 Analyst & Architect | Plano em `ImplementationPlans/FASE{N}_{descricao}.md` + Análise de Impacto | ✋ "A arquitetura está aprovada?" |
| **Passo 2 — Design** | 🎨 UI Designer & Prototyper | Alinhamento visual (usando as imagens de referência do desafio; pulado em ajustes lógicos sem nova UI) | ✋ "O protótipo/visual está aprovado?" |
| **Passo 3 — Desenvolvimento** | 💻 Dev Team | Código limpo + `ImplementationPlans/task.md` sincronizado atomicamente (`[ ]` → `[/]` → `[x]`) | — |
| **Passo 4 — Qualidade** | 🧪 Tester & Code Reviewer | Build (`ng build`), testes unitários, revisão de console e responsividade | Correção imediata se houver erros |
| **Passo 5 — Entrega** | 📚 Documenter & DevOps | `walkthrough.md` + atualização de `BACKLOG.md` e `task.md` + **commit incremental** | ✋ "Etapa concluída com sucesso." |

### Planejamento e Checklist de Tarefas (`ImplementationPlans/task.md`)
Antes de modificar arquivos de código:
1. Criar o plano em `ImplementationPlans/FASE{N}_{descricao}.md` (com **Detalhes de Revisão**, **Questões em Aberto**, **Alterações Propostas** e **Plano de Verificação**) e aguardar aprovação explícita do usuário.
2. Criar/atualizar a checklist em `ImplementationPlans/task.md` usando:
   - `[ ]` Tarefa pendente
   - `[/]` Tarefa em andamento
   - `[x]` Tarefa concluída

### Regras de Atomicidade do `task.md`
1. Ao **iniciar** a edição de um arquivo → marcar o item como `[/]`.
2. Ao **concluir** a edição → marcar imediatamente como `[x]` (na mesma rodada de ferramentas).
3. **Nunca iniciar o próximo arquivo sem consolidar o anterior.**
4. Ao encerrar o turno → garantir que o `ImplementationPlans/task.md` e o `BACKLOG.md` estão 100% sincronizados com as ações efetuadas.

### Trilogia de Habilidades Obrigatórias (para telas e componentes)
- **🧠 Brainstorming:** Avaliar UX, componentização, estados de loading/empty/erro e hierarquia visual antes de codar.
- **🎨 High-End Visual Design:** Fidelidade aos tokens verde-petróleo, profundidade limpa, fluidez nas transições, tipografia bem definida e empty states claros.
- **🔍 Curadoria:** Revisão visual no navegador (sem erros no console), validação de botões/modais/feedbacks, limpeza de imports não usados e entrega documentada.

---

## 5. Escopo Funcional das Telas

### Tela 1 — Consulta de Lotes (`Outros Créditos/Débitos`)
- **Cabeçalho:** Título `"Outros Créditos/Débitos"` + breadcrumb `Início > Outros Créditos/Débitos` + menu lateral (`Contábil`).
- **Painel de Filtros (recolhível):**
  - `Instituição Resp.`
  - `Instituição`
  - `Situação Lote` (select: `Todas`, `Aberto`, `Enviado`, `Confirmado`)
  - `ID Lote` (faixa `De` / `Até`)
  - `Valor Lote` (faixa `De` / `Até`)
  - `Data Entrada` (faixa `De` / `Até` com date picker)
  - Botão `Pesquisar` aplicando os filtros no serviço mock.
- **Barra de Ações:** `Confirmar`, `Enviar`, `Visualizar Justificativa`, `Incluir`, `Alterar`, `Excluir` e `Visualizar`.
  - `Alterar`, `Excluir` e `Visualizar` habilitados **apenas quando exatamente 1 lote estiver selecionado**.
- **Tabela de Resultados:**
  - Seleção por checkbox (individual e "selecionar todos").
  - Colunas: `ID Lote`, `Data Entrada`, `Valor` (pt-BR), `Quant. Lançamentos`, `Usuário Registro`, `Usuário Aprovação`, `Situação Lote`, `Data/Hora Situação Lote`.
- **Paginação:** Primeira (`<<`), Anterior (`<`), número da página, Próxima (`>`), Última (`>>`).

### Tela 2 — Modal `"Incluir Lançamento"` (e Fluxo de Lançamentos do Lote)
- Ao acionar **Incluir**, abrir modal sobre a tela de consulta/lote contendo:
  - **Seção Conta Corrente:**
    - `Conta Corrente *`: campo com busca (ícone de lupa) que localiza a conta no mock e exibe o **nome do titular** ao lado.
    - `Valor *`: monetário, obrigatório, maior que zero.
    - `Histórico *`: select, obrigatório (ex.: `"Lançamento Manual"`).
    - `Estorno`: checkbox.
    - `Documento *`: obrigatório.
    - `Descrição`: textarea.
    - `Situação`: somente leitura com valor inicial `"Pendente"`.
  - **Seção Documento CSC:**
    - `PA *`: select (demais campos podem ser simplificados).
  - **Ações de Lançamento:** `Visualizar`, `Incluir`, `Alterar`, `Excluir` e `Duplicar` para os lançamentos do lote.
  - **Validações Reativas:** Mensagens de erro claras; botão de confirmação só conclui com formulário válido.
  - **Comportamento:** Ao incluir, o lançamento aparece na grade de lançamentos do lote (dados em memória).

---

## 6. Critérios de Avaliação
| Critério | Peso |
|---|---|
| Funcionalidade: aderência das telas aos requisitos | 25% |
| Reactive Forms: estrutura, validações e experiência de erro | 20% |
| Organização do código: componentização, serviços e tipagem | 20% |
| RxJS / assincronismo e gerenciamento de estado | 10% |
| Fidelidade visual e usabilidade | 10% |
| Testes e qualidade geral (lint, README, commits) | 10% |
| Clareza na apresentação e defesa das decisões | 5% |

---

## 7. Roteiro de Fases (Commits Incrementais — 1 item por vez)
1. **Fase 1 — Setup do Ambiente, Estrutura de Pastas e Design System:** Verificar Node/Angular CLI, criar `.gitignore` e projeto Angular 17+ standalone, estruturar `core/`, `layouts/`, `pages/`, `shared/`, `styles/` (tokens verde-petróleo) + commit inicial.
2. **Fase 2 — Modelos e Dados Mock:** Criar interfaces TypeScript em `core/models/` e massa de dados mock realistas + commit.
3. **Fase 3 — Camada de Serviços (RxJS):** Criar serviços em `core/services/` com `Observables` (`of` + `delay`), filtragem, paginação, busca de conta corrente e operações em memória + commit.
4. **Fase 4 — Layout Base e Cabeçalho:** Criar shell da aplicação (`layouts/`) com sidebar `Contábil`, header `"Outros Créditos/Débitos"` e breadcrumb + commit.
5. **Fase 5 — Tela 1: Filtros Recolhíveis:** Implementar componente de filtros (`shared/components/`) com Reactive Forms e validador customizado de faixas (`De/Até`) + commit.
6. **Fase 6 — Tela 1: Barra de Ações, Tabela e Paginação:** Implementar seleção individual/total, habilitação condicional de botões, formatação pt-BR e paginação + commit.
7. **Fase 7 — Tela 2: Modal Incluir Lançamento e Grade de Lançamentos:** Implementar modal com Reactive Forms, busca de Conta Corrente com lupa, validações reativas, ações de lote/lançamento (`Incluir`, `Alterar`, `Excluir`, `Visualizar`, `Duplicar`) e ações da barra principal (`Confirmar`, `Enviar`, `Visualizar Justificativa`) + commit.
8. **Fase 8 — Qualidade, Testes e Entrega Final:** Loading/erro simulado, acessibilidade básica, testes unitários, revisão no navegador e `README.md` final + commit.
