# Validação do Aegis no Askesis (branch `aegis-validation`)

Prova de instalação do Aegis num repositório real, sem tocar na `main`.

## Instalação reproduzível

```bash
npm install   # @farifran/aegis é devDependency git pinada por commit
npx aegis status
npx aegis brief "<demanda>"
```

O pin é `github:farifran/aegis-kiss#604b43f139428299417c435af194cb077c0b455a`
(pacote ainda não publicado no npm). O adaptador OpenCode ficou em
`.opencode/plugins/aegis-brief.mjs` (shim para o pacote instalado).

## O que o `init` detectou sozinho

- Ecossistema Node/TypeScript, vitest, typecheck via `npm run typecheck`.
- Guardrails do próprio Askesis viraram `extraChecks`
  (security-html, locales-parity, sw-manifest).
- Regras geradas de sinais reais: DOM nativo sem framework, proibição de
  sinks HTML inseguros, paridade de locales/SW.
- Perguntas de intenção respondidas: local-first, dependências com
  aprovação humana, fronteiras modulares.
- Segundo `init` idempotente: preservou config e ARCHITECTURE.md.

## Achado real: layout sem `src/` — corrigido no Aegis

O Askesis não tem `src/` — o código vive na raiz e em pastas como
`services/`, `render/`, `listeners/`. Na primeira instalação o `init`
assumiu `src/` mesmo inexistente: o primeiro brief retornou
`NOT_APPLICABLE (empty_source)` com 0 arquivos, e o `status` avisou
"Raiz(es) de produto ausente(s): src". O contorno inicial foi listar
manualmente as pastas em `sourceRoots`, deixando arquivos da raiz
(`index.tsx`, `state.ts`, `locales/`) fora da fronteira.

A correção definitiva foi feita no repositório do Aegis
(`aegis-kiss` `604b43f`): `sourceRoots: ["."]` válido em toda a cadeia e
`init` detectando layout na raiz. Nesta branch a lista manual foi
removida; o produto é o repositório inteiro, menos protegidos,
`.harness`, `.opencode`, dependências e build. Verificado:

- `init --dry-run` detecta `sourceRoots: ["."]` sozinho; `init --yes`
  idempotente, sem avisos de raiz (só recomenda o git hook).
- `status`: 155 arquivos observados na raiz do repositório.
- Guard: `.harness/config/project.json` negado
  (`OUTSIDE_PRODUCT_ROOT`); `locales/pt.json` e `state.ts` dentro da
  fronteira (negados só pelo selo de contrato desatualizado).

## Briefs de demandas reais (raiz inteira)

- "corrigir cálculo de streak de hábitos" → `CANDIDATES`,
  alvo `services/selectors.ts` + teste relacionado. Bom, como antes.
- "adicionar novo hábito ao catálogo com tradução nos três idiomas" →
  `CANDIDATES`, alvo `render/progression.ts`, com `render.ts` e
  `state.ts` (raiz) entre as dependências. `locales/` já está dentro da
  fronteira, mas os JSON de tradução ainda não são selecionados pelo
  Discovery — limitação restante de seleção, não de fronteira.
- "corrigir sincronização criptografada quando o dispositivo volta
  online" → `UNKNOWN` honesto, mapa topográfico de 84 arquivos
  incluindo raiz (`index.tsx`, `i18n.ts`, `constants.ts`).
