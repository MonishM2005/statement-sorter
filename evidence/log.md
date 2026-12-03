# Codex session log

Record actual model and reasoning effort from the Codex UI for each session; do not infer settings that were not visible.

## 2026-12-03 — Foundation, implementation, verification, and CLI hardening
- Stage(s): Participant-authorized project labels are Understand, Plan, Design, Build, Test, Review, Document, Automate; canonical contest wording remains unconfirmed.
- Model / reasoning effort: GPT-6 (Codex, system-reported) / not exposed in this task.
- Why this setting: The environment supplied the model; no reasoning-effort choice was visible.
- Prompt summary: Restart statement-sorter in the SSH clone for the contest, build a usable CLI with synthetic data, document the rubric, and verify it.
- Result: npm ci completed from package-lock.json; 13 tests passed; ESLint passed; TypeScript typecheck passed; GitHub Actions run passed and uploaded the synthetic report artifact; CLI help and synthetic sample run passed. Sample report includes category totals, uncategorized rows, and a true duplicate group.
- Fixes from verification: Preserved CSV parser causes; rejected unsafe money totals; corrected Markdown escaping after a test exposed a newline bug; made duplicate sample exact; fixed CLI option validation, BOM handling, and comma-grouped INR parsing.
- What I learned / AGENTS.md change: Keep synthetic transactions only; record actual stage/model/effort; test CLI inputs as well as pure logic; don't claim the hosted workflow ran until it does.
## 2026-12-03 — Tax and expense review ledger; dependency security remediation
- Participant clarified the project focus: tax/expense summaries.
- Added a transaction-level monthly report ledger so every user-categorized row can be reviewed beside category totals; report labels explicitly state that they are not tax classifications or tax advice.
- The participant ran the project successfully on Node.js 26.14.0 and npm 11.21.3. Their initial install output reported 7 dependency advisories.
- Upgraded csv-parse, Vitest, and Vite to patched major lines. Clean npm ci and audit then reported 0 vulnerabilities.
- Local verification: 13 tests, ESLint, TypeScript typecheck/build, synthetic sample report, package pack, and isolated package install/run passed.
- npm 11 still prints an esbuild install-script approval notice; no persistent allowScripts approval was added.
- Model: GPT-6 (Codex, system-reported). Reasoning effort was not exposed in task context.

## 2026-12-03 — Expense cash-flow summary
- Follow-up product decision for the tax/expense focus: show debits, credits/refunds, and net amounts per category.
- Added debit and credit accumulators at integer-cent precision while preserving existing signed net totals.
- Added tests for a refund assigned to the same expense category, total debits/credits/net, and empty-month reports.
- Local tests, lint, typecheck, build, sample CLI, and zero-vulnerability audit passed.
- Model: GPT-6 (Codex, system-reported); reasoning effort was not exposed.

## 2026-12-03 — CSV header validation
- Required CSV headers are now rejected when repeated; unrelated extra columns remain accepted.
- Added regression coverage for a duplicated amount header.
- Model: GPT-6 (Codex, system-reported); reasoning effort not exposed.

## 2026-12-03 — Versioned runnable release
- Added a tag-triggered workflow with audit, tests, lint, typecheck, build, package, and GitHub Release publication. Its GITHUB_TOKEN is limited to contents:write for creating the release.
- Published tag v1.0.0 with statement-sorter-1.0.0.tgz; release workflow succeeded.
- Downloaded the public asset, installed it in a clean temporary Windows directory, and verified debit/credit/net totals, the transaction ledger, and duplicate reporting from synthetic input.

## 2026-12-03 — Chosen eight-stage map and design record
- The participant said lifecycle labels were unknown and delegated the choice. Selected Understand, Plan, Design, Build, Test, Review, Document, Automate as project labels, explicitly not official workshop wording.
- Added evidence/design.md with architecture, local-only data flow, data decisions, and acceptance criteria.
- Updated AGENTS.md and rubric/lifecycle evidence to use this map while preserving uncertainty about the workshop canonical list.
- Model: GPT-6 (Codex, system-reported); reasoning effort was not visible.


## 2026-12-03 -- Monthly recurring-debit review candidates
- Participant chose monthly review improvements, then selected recurring expense and subscription flags.
- Implemented a deterministic candidate heuristic: three negative transactions with the same normalized description, 25-to-35-day gaps, and amounts within 10% of the median; only rows on or before the selected report month count.
- Added two regression tests for positive detection, historical cutoff, variable amounts, and credits; added a synthetic three-month example and a Subscriptions rule.
- Local verification: 16 tests, lint, typecheck, build, three synthetic monthly reports, and npm audit (0 vulnerabilities) passed. The November report shows the streaming-service candidate with its three dates and amounts.
- Model: GPT-6 (Codex, system-reported); reasoning effort not exposed.


## 2026-12-03 -- v1.1.0 release verified
- Main checks passed for documentation commit 0784928; release workflow passed for tag v1.1.0.
- Published asset was downloaded, installed in a clean Windows temporary directory, and verified against the synthetic three-month statement.
- Release SHA-256: D8515A5BA433BAD60BB09930859AD99B045322240EB58A202D3EC73A1FFD0B9E.


## 2026-12-03 -- Evidence pack and local privacy hardening
- Repaired the model/effort table so all recorded sessions are inside the table.
- Checked contest deliverables and marked verified evidence; submission cutoff and final submission remain participant actions.
- Added default Git ignores for statement CSVs and local package tarballs.
- Reviewed committed file names and ran a targeted Git-history pattern scan; only the synthetic CSV is committed and no checked credential or long numeric identifier patterns were found.


## 2026-12-03 -- Explicit recurrence aliases for changing references
- Improved candidate grouping for statements that append changing payment references: merchant rules can now set an optional, specific `recurringKey`. The broad category is never used as a grouping key.
- Added tests for alias parsing, changing reference IDs, report labeling, and invalid aliases; the synthetic sample now demonstrates three distinct reference suffixes.
- Verification: 17 tests, lint, typecheck, build, synthetic reports, and npm audit (0 vulnerabilities) passed locally. The v1.2.0 main and release workflows passed, and the public asset was downloaded and smoke-tested on Windows.


## 2026-12-03 -- Generic bank CSV import support
- Broadened input from one normalized header set to common date/description aliases and signed amount or separate withdrawal/deposit fields; supports ISO and day-first date formats. Balance and reference columns remain extra data and are ignored.
- Replaced the synthetic demo with a bank-style export that also exercises recurring alias grouping.
- Added regression coverage for split columns, date normalization, ambiguous modes, missing amounts, and duplicate recognized headers.
- Final clean-install verification: 19 tests, lint, typecheck, build, bank-style sample CLI, and npm audit (0 vulnerabilities) passed. The actual public v1.3.0 asset matched GitHub's SHA-256 digest, installed in a clean Windows temp directory, and produced the expected recurring candidate; main and release workflows passed.


## 2026-12-03 -- Monthly review checklist and Windows CSV guidance
- Added a report-front checklist with counts and next steps for uncategorized rows, possible recurring debit candidates, and duplicate groups. Duplicate rows remain visible and are never removed automatically.
- Clarified that bank export options vary, the CLI accepts CSV only, and the user runs it against a local downloaded file path. Added a Windows example and an Excel-to-CSV UTF-8 fallback; no statement upload is involved.
- The participant steered the project back to CLI-first implementation; GUI work is deferred until the tested core is stable.
- Verification on the cloned Windows repository: 19 tests passed, lint and typecheck passed, CLI build passed, `npm audit --audit-level=low` reported 0 vulnerabilities, and the synthetic sample generated September, October, and November reviews. Inspected the November report's checklist and totals.
- Model: GPT-6 (Codex, system-reported); reasoning effort was not exposed.
