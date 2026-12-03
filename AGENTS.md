# AGENTS.md

## Project
A local CLI that categorizes bank and UPI statement CSVs, flags duplicates and uncategorized rows, and creates monthly Markdown reports.

## Stack and commands
- Node.js 22.12+, 24, or 26+, TypeScript, Vitest, ESLint
- Clean install: npm ci
- Update dependencies: npm install
- Test: npm test
- Lint: npm run lint
- Typecheck: npm run typecheck
- Run: npm start -- data/sample-statement.csv

## Working rules
- Use only synthetic statement data in Git. Never commit real financial data.
- Keep parsing, categorization, duplicate detection, and summaries easy to test.
- Every new rule or feature needs a test.
- Reject unknown CLI flags and test malformed or missing options.
- Record lifecycle stage, model, reasoning effort, prompt summary, and outcome in evidence/. Use the participant-authorized stage map in evidence/lifecycle-evidence.md; do not present it as official workshop wording. Record model or effort as unavailable unless visible.
- Commit after each logical step with a descriptive message.

## Known pitfalls
- Negative amounts are debits and positive amounts are credits; retain the sign in summaries.
- CSV descriptions may contain quoted commas or line breaks; use a CSV parser. Accept only documented header/date aliases; normalize all supported dates to ISO. Reject ambiguous amount modes and keep debit/credit signs explicit.
- Amounts may use Western or Indian comma grouping, but malformed grouping must be rejected.
- Merchant rules may include a specific optional `recurringKey` to group variable reference suffixes for the same merchant; do not group by broad category.
- Recurring-debit flags are heuristic candidates only: same normalized description, three negative charges 25 to 35 days apart, and amounts within 10% of the median; use no future rows and never present them as confirmed subscriptions or tax advice.
- Duplicate identity is normalized date + case-insensitive trimmed description + numeric amount.
- All sample transactions and generated screenshots must remain synthetic.