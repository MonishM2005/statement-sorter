# Codex capability and participant review log

## 2026-12-03 — Build, verify, and publish the project

### Participant prompt summary

Build the bank/UPI statement-sorter project from the SSH-linked Windows clone for the month-long GeeksforGeeks × OpenAI contest. The participant later selected tax/expense summaries as the problem focus.

### Codex capabilities used

- Read and mapped the repository, AGENTS.md, current code, tests, and contest evidence before editing.
- Implemented and edited TypeScript, tests, Windows instructions, lifecycle/design/security/release evidence, and GitHub Actions workflows.
- Ran local npm install, test, lint, typecheck, build, sample-run, audit, pack, and isolated installed-package smoke checks.
- Used web research for the contest page, upstream security advisories, npm script-approval behavior, and GitHub CLI/workflow release permissions.
- Used Git/SSH to commit and push changes, and GitHub Actions/API checks to observe hosted runs, artifacts, tags, and release assets.

### Human input and review

- The participant supplied the target project, Windows clone path, contest requirements, deadline window, and later identified tax/expense summaries as the problem focus.
- The participant ran npm ci, tests, lint, typecheck, build, and the sample CLI locally on Node.js 26.14.0/npm 11.21.3 and shared the output. That exposed seven audit findings and npm 11 install-script notices.
- The participant delegated the lifecycle framework because no stage list was available; the chosen project stages are clearly marked as non-canonical.
- The participant chose monthly review improvements and recurring expense/subscription flags. A personal success measure and sanitized bank-specific CSV example have not been supplied. Do not invent them.

### Findings, fixes, and outcomes

- Upgraded vulnerable csv-parse/Vitest/Vite dependencies; a clean install and `npm audit --audit-level=low` reported zero vulnerabilities.
- Kept the npm 11 esbuild script approval unmodified after automatic review rejected changing the persistent allowlist without explicit authorization; clean install and checks still passed.
- Added report ledger, debit/credit/net totals, duplicate-header validation, and regression tests.
- Published v1.0.0; downloaded the release asset on Windows, installed it in a clean temp directory, and verified its report output.
- Automated tests, static checks, monthly synthetic report, and release packaging in GitHub Actions.

### Model and effort

Model: GPT-6 (Codex, system-reported). Reasoning-effort setting was not exposed in the task context.


## 2026-12-03 — Report review checklist and bank CSV workflow

### Prompt summary

Improve the monthly expense review. Clarify whether users can rely on bank CSV exports and how a local statement file reaches the CLI. The participant chose a CLI-first core and deferred the GUI until later.

### Capabilities and outcome

- Added a count-based checklist to each generated report with concrete next steps for uncategorized rows, recurring candidates, and duplicate groups.
- Documented Windows bank-site export steps, local file-path usage, CSV-only support, Excel-to-CSV fallback, and privacy boundaries.
- Ran 19 tests, lint, typecheck, CLI build, synthetic multi-month CLI generation, and dependency audit; all passed, with 0 reported vulnerabilities. Reviewed the generated November report.

### Model and effort

Model: GPT-6 (Codex, system-reported). Reasoning-effort setting was not exposed in the task context.


## 2026-12-03 ? Exact paise aggregation hardening

### Prompt summary

Prevent rounding drift in large INR transaction summaries while preserving the existing CSV and report workflow.

### Capabilities and outcome

- Refactored transaction amounts and monthly/category aggregates to exact integer paise using JavaScript BigInt.
- Added a regression test with large values whose aggregate exceeds Number safe-integer precision; formatted report output remains exact and uses Indian digit grouping.
- Verified on the linked Windows clone: 14 tests pass, lint, typecheck, build, sample CLI report generation, and npm audit (0 vulnerabilities).
- Updated the design record. Left untracked user data and package archive out of the change.

### Model and effort

Model: GPT-6 (Codex, system-reported). Reasoning-effort setting was not exposed in the task context.


## 2026-12-03 -- Monthly recurring-debit review candidates

### Participant input

The participant selected monthly review improvements, then chose recurring expense and subscription flags. A more specific personal annoyance and success measure were requested and are pending; no private statement data was requested.

### Prompt summary

Add a useful, explainable monthly review signal for likely recurring expense charges while keeping the tool local, deterministic, and explicit about uncertainty.

### Codex capabilities and outcome

- Inspected the existing parser, report generation, rules, tests, and sample workflow before changing the design.
- Researched Indian recurring-payment context and documented source limitations in evidence/problem-research.md; kept the participant's personal experience unclaimed.
- Implemented a conservative historical pattern detector and report section; added positive and negative regression coverage and a synthetic three-month example.
- Updated the spec, design heuristic, Windows README, lifecycle evidence, model log, and contributor instructions.
- Local clean-install gate: 16 tests, lint, typecheck, build, sample CLI, and npm audit (0 vulnerabilities) passed.
- Packed v1.1.0 and installed it in a fresh Windows temporary directory; its CLI produced the expected candidate and dates. SHA-256: D7463C6761B201A714C21B27988AA8FF0EB6A186820137F47ABFB289A6C2FF19. The public v1.1.0 asset (6,608 bytes; SHA-256 D8515A5BA433BAD60BB09930859AD99B045322240EB58A202D3EC73A1FFD0B9E) was independently downloaded and smoke-tested on Windows. GitHub main and release workflows passed. Release: https://github.com/MonishM2005/statement-sorter/releases/tag/v1.1.0.

### Model and effort

Model: GPT-6 (Codex, system-reported). Reasoning-effort setting was not exposed in the task context.


## 2026-12-03 -- User-defined recurring merchant aliases

### Prompt summary

Reduce false negatives when a recurring transaction's bank description contains a changing reference suffix, while keeping merchant grouping user-controlled and explainable.

### Capabilities and outcome

- Extended the existing JSON rule parser with an optional `recurringKey`; a rule's category is never used as a recurrence alias.
- Added regression coverage using three synthetic monthly statement descriptions with different reference IDs and the same explicit alias. Without the alias, those rows do not get grouped.
- Updated the example data, README, spec, architecture notes, contributor guardrails, lifecycle, and model/effort evidence.
- Local verification: 17 tests, lint, typecheck, build, sample report generation, and npm audit (0 vulnerabilities) passed.
- Clean release gate passed: 17 tests, lint, typecheck, build, sample reports, and audit (0 vulnerabilities). Main CI (https://github.com/MonishM2005/statement-sorter/actions/runs/47102015067) and release CI (https://github.com/MonishM2005/statement-sorter/actions/runs/47102154228) passed.
- Published [v1.2.0](https://github.com/MonishM2005/statement-sorter/releases/tag/v1.2.0), downloaded the public tarball into a clean Windows temp directory, installed it, and verified the alias output. SHA-256: CB8D765FBA68AA5F3582038651855E339E1BAC12F5AD093CAD53FD695867AFEF.

### Model and effort

Model: GPT-6 (Codex, system-reported). Reasoning-effort setting was not exposed in the task context.


## 2026-12-03 -- Generic bank CSV header mapping

### Prompt summary

Make statement import useful with common generic bank CSV headers and separate debit/credit columns, without claiming compatibility with specific banks absent sanitized examples.

### Codex capabilities and outcome

- Refactored CSV header selection, strict date normalization, and money parsing. Signed amount mode remains supported; split debit/credit mode turns withdrawals negative and deposits positive.
- Added tests for generic date/narration/withdrawal/deposit headers, DD/MM, DD-MM, DD-MMM dates, ambiguous amount modes, and missing amounts.
- Changed the synthetic demo to exercise these bank-export patterns and the recurring alias feature.
- Clean-install verification passed: 19 tests, lint, typecheck, build, sample CLI, and npm audit (0 vulnerabilities). The public v1.3.0 tarball was downloaded, its GitHub SHA-256 digest matched, and its CLI passed a clean Windows install/report smoke test. Main and release workflows passed.

### Model and effort

Model: GPT-6 (Codex, system-reported). Reasoning-effort setting was not exposed in the task context.
