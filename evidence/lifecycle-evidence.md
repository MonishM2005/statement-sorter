# Lifecycle evidence map

The contest brief says the lifecycle starts at Understand and ends at Automate. The intermediate labels below are working labels only; replace them with the workshop's exact names when available.

| Working stage | Concrete deliverable | Evidence | Status |
| --- | --- | --- | --- |
| Understand | Capture the specific monthly statement-sorting annoyance, user constraints, and success measure. | evidence/spec.md; participant detail still needed | In progress |
| Plan | Define inputs, outputs, privacy boundaries, edge cases, and the month plan. | evidence/spec.md; evidence/contest-plan.md | Done; exact workshop stage mapping pending |
| Build | Implement CSV/rules parsing, categorization, duplicate detection, reports, and CLI options. | src/; rules.json; data/sample-statement.csv; commit history | Done for initial scope |
| Test | Exercise parser, rules, summaries, duplicates, CLI arguments, and error cases. | tests/; session log; successful local run | npm ci; 13 tests passed |
| Review | Run lint/typecheck, inspect generated output, and fix issues found by evidence. | eslint.config.js; npm test/lint/typecheck results in evidence/log.md; sample report run | Done for this iteration |
| Document | Explain Windows setup, privacy, rule editing, options, and project decisions. | README.md; AGENTS.md; evidence/ | Done for current scope |
| Release | Produce a clean install path and a runnable tagged release or other accepted submission artifact. | GitHub repo and README | Pending participant Node setup and release preparation |
| Automate | Run the scheduled synthetic report workflow and retain its artifact. | .github/workflows/monthly-report.yml | Hosted run passed on a7c0ae2; artifact recorded in evidence/automation-run.md |

## Mapping rule
These working labels do not claim to be the official eight workshop stages. Keep the deliverables, then map them to the exact workshop wording when it is available.