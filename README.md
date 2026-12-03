# statement-sorter

Every month I export my bank statement and spend an hour sorting transactions into categories in a spreadsheet. statement-sorter does that in seconds.

It reads a statement CSV, categorizes each transaction using an editable `rules.json` (for example, "SWIGGY" → Food, "IRCTC" → Travel), flags duplicate and uncategorized transactions, and writes a monthly Markdown summary with totals per category.

- Rules you control: no black box, just a JSON file you can edit
- Catches duplicates and unknown merchants instead of silently miscounting
- Runs locally, so your data never leaves your machine
- A GitHub Action generates the monthly report automatically
- Demo data is fully synthetic

Built solo for GeeksforGeeks x OpenAI *Build with Codex*, covering all eight lifecycle stages. See `AGENTS.md` and `evidence/` for the Codex process, model choices, and reasoning-effort log.

Manually sorting bank statements each month is tedious and error-prone. statement-sorter is a Node/TypeScript CLI that categorizes transactions with user-editable rules, flags duplicates and unknown merchants, and produces a monthly summary. A scheduled GitHub Action automates the report. Built with Codex across all lifecycle stages, with documented model and effort choices.
