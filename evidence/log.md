# Codex session log

Record actual model and reasoning effort from the Codex UI for each session; do not infer settings that were not visible.

## 2026-12-03 — Foundation, implementation, verification, and CLI hardening
- Stage(s): Working labels are Understand, Plan, Build, Test, Review, Document, Release, Automate; exact contest mapping pending workshop materials.
- Model / reasoning effort: GPT-6 (Codex, system-reported) / not exposed in this task.
- Why this setting: The environment supplied the model; no reasoning-effort choice was visible.
- Prompt summary: Restart statement-sorter in the SSH clone for the contest, build a usable CLI with synthetic data, document the rubric, and verify it.
- Result: npm ci completed from package-lock.json; 13 tests passed; ESLint passed; TypeScript typecheck passed; GitHub Actions run passed and uploaded the synthetic report artifact; CLI help and synthetic sample run passed. Sample report includes category totals, uncategorized rows, and a true duplicate group.
- Fixes from verification: Preserved CSV parser causes; rejected unsafe money totals; corrected Markdown escaping after a test exposed a newline bug; made duplicate sample exact; fixed CLI option validation, BOM handling, and comma-grouped INR parsing.
- What I learned / AGENTS.md change: Keep synthetic transactions only; record actual stage/model/effort; test CLI inputs as well as pure logic; don't claim the hosted workflow ran until it does.