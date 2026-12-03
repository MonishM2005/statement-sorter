# AGENTS.md

## Project
A local CLI that categorizes bank and UPI statement CSVs, flags duplicates and uncategorized rows, and creates monthly Markdown reports.

## Stack and commands
- Node.js 22+, TypeScript, Vitest
- Install: npm install
- Test: npm test
- Typecheck: npm run typecheck
- Run: npm start -- data/sample-statement.csv

## Working rules
- Use only synthetic statement data in Git. Never commit real financial data.
- Keep parsing, categorization, duplicate detection, and summaries easy to test.
- Add tests for behavior changes.
- Record observed lifecycle stage, model, reasoning effort, prompt summary, and outcome in evidence/. Do not guess workshop stage names or model settings.
