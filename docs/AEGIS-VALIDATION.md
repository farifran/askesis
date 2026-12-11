# Validação do Aegis no Askesis (branch `aegis-validation`)

Prova de instalação do Aegis num repositório real, sem tocar na `main`.

## Instalação reproduzível

```bash
npm install   # @farifran/aegis é devDependency git pinada por commit
npx aegis status
npx aegis brief "<demanda>"
```

O pin é `github:farifran/aegis-kiss#676e681ddc7902b3fa1f08d1f001c8d45841fb9e`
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

## Achado real: layout sem `src/`

O Askesis não tem `src/` — o código vive na raiz e em pastas como
`services/`, `render/`, `listeners/`. O `init` assumiu `src/` mesmo
inexistente: o primeiro brief retornou `NOT_APPLICABLE (empty_source)`
com 0 arquivos, e o `status` avisou "Raiz(es) de produto ausente(s): src".

Correção manual nesta branch: `sourceRoots` em
`.harness/config/project.json` lista as pastas reais
(`api, boot, contracts, data, listeners, render, services, tests, types`)
e a regra `PRODUCT-BOUNDARY` foi ajustada. Limitação restante: arquivos
de código na raiz (`index.tsx`, `state.ts`, `locales/` etc.) ficam fora
da fronteira do Aegis. A correção definitiva é o `init` detectar layout
sem `src/` — trabalho futuro no Aegis, não nesta branch.

## Briefs de demandas reais (após a correção)

- "corrigir cálculo de streak de hábitos" → `CANDIDATES`,
  alvo `services/selectors.ts` + teste relacionado. Bom.
- "adicionar novo hábito ao catálogo com tradução nos três idiomas" →
  `CANDIDATES` fraco (`render/progression.ts`); catálogo/locales ficaram
  fora porque `locales/` não é raiz configurada.
- "corrigir sincronização criptografada quando o dispositivo volta
  online" → `UNKNOWN` honesto, com `services/cloud.ts` entre os
  considerados sem confiança suficiente.
