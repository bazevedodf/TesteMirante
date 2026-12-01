# FASE 4 — Layout Base e Cabeçalho (`layouts/`)
> Data: 01/12/2026 · Status: Concluído · Objetivo: Construir o shell da aplicação (`ShellLayoutComponent`) com sidebar "Contábil", cabeçalho "Outros Créditos/Débitos", breadcrumb e rota inicial em `pages/consulta-lotes/`.

---

## Detalhes de Revisão (User Review Required)
> [!IMPORTANT]
> - **Padrão de 3 Arquivos Obrigatórios:** Todo componente (`shell-layout` e `consulta-lotes`) terá `.component.ts`, `.component.html`, `.component.scss` (e `.component.spec.ts`), sem HTML/CSS inline.
> - **Responsividade Mobile-First:**
>   - Em telas móveis (`< 768px`), a sidebar lateral transforma-se em barra/menu compacto acessível via botão no header, evitando overflow horizontal.
>   - Em tablet e desktop (`>= 768px`), exibe a sidebar fixa estreita (`72px`) à esquerda com o ícone e rótulo **"Contábil"**, exatamente como na imagem de referência 2.
> - **Roteamento:** `app.routes.ts` carregará `ShellLayoutComponent` com rota filha padrão para `ConsultaLotesPageComponent`.

### Análise de Impacto (Obrigatória)
- **Prós:**
  - Separa a moldura estrutural (`layouts/`) da lógica das telas (`pages/`).
  - Prepara o `<router-outlet>` para receber os filtros, tabela e modais nas Fases 5, 6 e 7.
- **Contras:**
  - Exige atenção extra nos media queries para manter o header e breadcrumb legíveis em 320px+.
- **Impacto Arquitetural:**
  - Substitui o template padrão inicial do `AppComponent` pelo shell real do módulo Contábil.

---

## Questões em Aberto
> [!WARNING]
> 1. A estrutura de layout (`ShellLayoutComponent` + rota inicial `ConsultaLotesPageComponent`) proposta em `FASE4_layout_base.md` está aprovada para iniciarmos o desenvolvimento?

---

## Alterações Propostas

### Layouts (`Front-End/src/app/layouts/shell-layout/`)
#### [NEW] `shell-layout.component.ts`, `.html`, `.scss`, `.spec.ts`
Sidebar `Contábil`, header `"Outros Créditos/Débitos"`, breadcrumb `Início > Outros Créditos/Débitos` e `<router-outlet>`.

### Pages (`Front-End/src/app/pages/consulta-lotes/`)
#### [NEW] `consulta-lotes.page.ts`, `.html`, `.scss`, `.spec.ts`
Smart Component inicial da Tela 1 (container base pronto para receber Filtros, Ações e Tabela nas Fases 5–7).

### Roteamento e Raiz (`Front-End/src/app/`)
#### [MODIFY] `app.routes.ts`
Configuração da rota padrão apontando para `ShellLayoutComponent` → `ConsultaLotesPageComponent`.
#### [MODIFY] `app.component.ts`, `app.component.html`, `app.component.spec.ts`
Limpeza do boilerplate inicial para renderizar apenas `<router-outlet />`.

---

## Plano de Verificação
- Executar `npx ng build`.
- Executar `npx ng test --watch=false --browsers=ChromeHeadless` cobrindo `ShellLayoutComponent`, `ConsultaLotesPageComponent` e `AppComponent`.
- Validar no navegador (console sem erros + responsividade Mobile/Desktop).
- Registrar evidências em `Teste/FASE4_layout_base.md`.

