# Codex session log

Record actual model and reasoning effort from the Codex UI for each session; do not infer settings that were not visible.

## 2026-12-03 — Foundation, implementation, and verification
- Stage(s): Project setup/build/test; official contest lifecycle labels pending workshop materials.
- Model / reasoning effort: GPT-6 (Codex, system-reported) / not exposed in this task.
- Why this setting: The environment supplied the model; no reasoning-effort choice was visible.
- Prompt summary: Restart statement-sorter in the SSH clone for the contest, build a usable CLI with synthetic data, and verify it.
- Result: 6 tests passed; ESLint passed; TypeScript typecheck passed; sample CLI wrote reports/2026-11.md with category totals, an uncategorized list, and an exact duplicate group.
- Fixes from verification: Preserved the CSV parser cause; rejected amounts outside safe cents precision; corrected Markdown escaping after a test exposed newline corruption; made the sample contain a true duplicate.
- What I learned / AGENTS.md change: Keep only synthetic transactions in the public repo; record stage/model/effort facts, not guesses. Added guidance for signed values, CSV parsing, and duplicate identity.