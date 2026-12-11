<!-- aegis:begin -->
## Aegis
- Não trivial: `npx @farifran/aegis "<demanda>"`, contrato em `.harness/runtime/contract.md`, revisão proporcional ao risco, `npx @farifran/aegis verify-contract --dry-run && npx @farifran/aegis record-review PASS` e selo humano antes de implementar.
- Trivial e bem especificada: teste focal e `npx @farifran/aegis check --allow <arquivos>`.
- Fechar: `git add -- <autorizados> && npx @farifran/aegis check && npx @farifran/aegis verify-staged`.
<!-- aegis:end -->
