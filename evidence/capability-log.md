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
- The participant has not yet chosen monthly review vs annual totals vs tax-preparer export, and has not supplied sanitized bank CSV headers/examples. Do not invent them.

### Findings, fixes, and outcomes

- Upgraded vulnerable csv-parse/Vitest/Vite dependencies; a clean install and `npm audit --audit-level=low` reported zero vulnerabilities.
- Kept the npm 11 esbuild script approval unmodified after automatic review rejected changing the persistent allowlist without explicit authorization; clean install and checks still passed.
- Added report ledger, debit/credit/net totals, duplicate-header validation, and regression tests.
- Published v1.0.0; downloaded the release asset on Windows, installed it in a clean temp directory, and verified its report output.
- Automated tests, static checks, monthly synthetic report, and release packaging in GitHub Actions.

### Model and effort

Model: GPT-6 (Codex, system-reported). Reasoning-effort setting was not exposed in the task context.
