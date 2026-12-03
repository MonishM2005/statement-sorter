# Initial specification

## Inputs
CSV with date, description, amount columns; ordered JSON keyword/category rules; optional month, rules path, and output path.

## Outputs
A monthly Markdown report with category debit, credit, and net totals; a transaction-level review ledger; transaction count; uncategorized rows; and duplicate groups. Category names are user-defined and do not determine tax treatment.

## Edge cases
- Duplicate key: normalized date + trimmed case-insensitive description + amount. List every row in a duplicate group; drop nothing.
- Keep negative debits and positive credits signed.
- Keep blank descriptions and show them as uncategorized.
- Support quoted CSV commas; reject malformed dates and nonnumeric amounts clearly.
- An explicitly selected empty month produces a zero-total report.

## Provisional project breakdown
1. Understand the monthly categorization problem and define success.
2. Specify inputs, outputs, privacy, and edge cases.
3. Plan pure logic and separate CLI file I/O.
4. Implement CSV parsing, rules, categorization, duplicates, and totals.
5. Test normal cases and edge cases with synthetic data.
6. Review behavior, privacy, usability, and fix issues.
7. Document setup and runnable usage.
8. Automate a monthly synthetic report and prepare a runnable release.

Replace these provisional descriptions with the workshop's exact eight stage names when supplied.
