<!--
GUIA DE ESTRUTURA — ARCHITECTURE.md (comentários HTML são removidos pelo parser: 0 tokens no brief.md)
Sintaxe: `- `ID-UPPER-KEBAB` [hard|default] [forbid: tok1, tok2]: regra objetiva`
-->

# Arquitetura do Produto — habit-tracker-ai-vercel (api/, boot/, contracts/, data/, listeners/, render/, services/, tests/, types/)

## Regras

- `PRODUCT-BOUNDARY` [hard]: Alterar apenas produto/testes nas raízes configuradas em .harness/config/project.json; nunca editar arquivos protegidos ou o harness sem exceção humana.
- `VANILLA-FIRST` [default]: JavaScript nativo sem frameworks UI externos; evitar novas dependências sem aprovação.
- `NO-UNSAFE-HTML` [hard] [forbid: innerHTML, insertAdjacentHTML, createContextualFragment]: Proibido em sinks DOM de usuário/IA; usar sanitização explícita + `replaceChildren` ou `textContent`.
- `GUARDRAILS-AND-PARITY` [hard]: Preservar paridade de locales, manifestos offline/SW e guardrails ativos sem desabilitá-los.
- `LOCAL-FIRST` [hard]: Dados do usuário ficam locais por padrão; nenhuma telemetria ou envio externo sem exceção humana explícita.
- `DEPENDENCY-APPROVAL` [default]: Novas dependências exigem aprovação humana e justificativa de por que stdlib/código existente não resolve.
- `MODULE-BOUNDARIES` [default]: Respeitar fronteiras entre módulos existentes; comunicação entre módulos só por interfaces públicas.
