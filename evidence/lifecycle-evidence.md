# Lifecycle evidence map

The contest brief says the lifecycle starts at Understand and ends at Automate. The intermediate labels below are working labels only; replace them with the workshop's exact names when available.

| Working stage | Concrete deliverable | Evidence | Status |
| --- | --- | --- | --- |
| Understand | Capture the specific expense-summary annoyance, user constraints, and success measure. | evidence/spec.md; participant identified tax/expense summaries as the focus | In progress; sanitized examples and success measure pending |
| Plan | Define inputs, outputs, privacy boundaries, edge cases, and the month plan. | evidence/spec.md; evidence/contest-plan.md | Done; exact workshop stage mapping pending |
| Build | Implement CSV/rules parsing, categorization, duplicate detection, reports, and CLI options. | src/; rules.json; data/sample-statement.csv; transaction ledger | Current CLI scope built; user-defined categories do not determine tax treatment |
| Test | Exercise parser, rules, summaries, duplicates, CLI arguments, and error cases. | tests/; session log; clean install | npm ci; 13 tests passed on Node 26/npm 11 |
| Review | Run lint/typecheck, inspect generated output, review privacy, and fix issues found by evidence. | evidence/security-audit.md; local report inspection; npm audit | 0 vulnerabilities; lint/typecheck passed |
| Document | Explain Windows setup, privacy, rule editing, options, and project decisions. | README.md; AGENTS.md; evidence/ | Done for current scope |
| Release | Produce a clean install path and a runnable tagged release or other accepted submission artifact. | GitHub Release v1.0.0; evidence/release.md; README | Published release downloaded, installed, and smoke-tested on Windows |
| Automate | Run the scheduled synthetic report workflow and retain its artifact. | .github/workflows/monthly-report.yml; evidence/automation-run.md | Hosted push workflow passed and retained package plus synthetic report artifacts |

## Mapping rule
These working labels do not claim to be the official eight workshop stages. Keep the deliverables, then map them to the exact workshop wording when it is available.