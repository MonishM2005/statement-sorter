# Lifecycle evidence map

The participant supplied the contest endpoints (Understand through Automate) and delegated the stage framework because no workshop list was available. The following eight labels are the project’s chosen map; they are not represented as official workshop wording. If the organizer later supplies canonical names, map the existing evidence to those names.

| Date | Chosen stage | Concrete deliverable | Evidence | Status |
| --- | --- | --- | --- | --- |
| 2026-12-03 | Understand | Capture the participant-selected problem focus and research-backed hypothesis; distinguish it from personal validation. | evidence/spec.md; evidence/problem-research.md; participant confirmed tax/expense summaries and recurring-payment flags | Research-backed hypothesis; direct usability feedback pending |
| 2026-12-03 | Plan | Define inputs, outputs, privacy boundaries, edge cases, and month plan. | evidence/spec.md; evidence/contest-plan.md | Defined for the current CLI scope |
| 2026-12-03 | Design | Document architecture, data flow, module boundaries, privacy, and acceptance criteria. | evidence/design.md | Done; bank-specific mapping remains an open question |
| 2026-12-03 | Build | Implement CSV/rules parsing, categorization, duplicate detection, monthly debit/credit/net summaries, recurring-debit candidates with user-defined aliases, generic bank header mapping, CLI options, and a count-based review checklist. | src/; rules.json; data/sample-statement.csv | Current CLI scope built; user-defined categories do not determine tax treatment |
| 2026-12-03 | Test | Exercise parser, generic bank headers, split withdrawals/deposits, dates, rules, refunds, summaries, duplicates, recurring candidates, CLI arguments, and error cases. | tests/; evidence/log.md; clean install | 19 tests pass on Node 26/npm 11; tests, lint, typecheck, build, synthetic CLI run, and audit passed for the review-checklist update |
| 2026-12-03 | Review | Run lint/typecheck/audit, inspect generated output, and review privacy. | evidence/security-audit.md; reports/2026-11.md | 0 audit vulnerabilities; lint/typecheck passed; synthetic report checklist and totals reviewed |
| 2026-12-03 | Document | Explain Windows setup, privacy, rules, usage, CSV download/export, and decisions. | README.md; AGENTS.md; evidence/ | Windows instructions now explain bank export variability and CSV-only input |
| 2026-12-03 | Automate | Run scheduled synthetic reports and publish audited runnable releases. | .github/workflows/monthly-report.yml; .github/workflows/release.yml; evidence/automation-run.md; evidence/release.md | Main checks and release workflows passed for v1.3.0; public package asset published |

## Mapping rule

This is the participant-authorized project map. Do not call these exact workshop labels unless workshop materials confirm them. Keep each stage tied to a dated artifact, actual Codex work, and a human-reviewed outcome.
