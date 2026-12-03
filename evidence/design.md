# Design: local expense statement summarizer

## Architecture

```mermaid
flowchart LR
  CSV[Statement CSV] --> CLI[CLI file and option handling]
  RULES[Editable rules.json] --> CLI
  CLI --> PARSE[Parse and validate rows]
  PARSE --> MATCH[Apply first matching user rule]
  MATCH --> MONTH[Select each month]
  MONTH --> SUMMARY[Aggregate cents; retain every row; flag duplicates and uncategorized rows]
  SUMMARY --> REPORT[Render Markdown totals and transaction ledger]
  REPORT --> LOCAL[Write reports locally]
```

## Module boundaries

- `src/cli-args.ts` validates user-facing options without file I/O.
- `src/cli.ts` reads local input, chooses months, and writes reports.
- `src/core.ts` parses CSV and rules, categorizes transactions, computes monthly debit/credit/net totals, detects duplicates, and renders Markdown.
- `rules.json` is an ordered, user-editable keyword-to-category list; the first case-insensitive match wins.

## Data and privacy decisions

- Accept one normalized CSV shape: `date,description,amount`. Unknown extra columns are ignored; required columns must exist exactly once.
- Require ISO dates and signed INR amounts with no more than two decimal places. Negative values are debits; positive values are credits.
- Aggregate using exact integer paise (`bigint`), avoiding floating-point rounding. Show debits as positive outflow totals, credits as positive inflow totals, and net as signed movement.
- Flag exact duplicate groups but retain every transaction; do not silently delete records.
- Keep statements and generated reports on the user’s machine. Git contains synthetic examples only.
- Category labels are user choices. The program does not decide tax treatment, deductible status, or tax liability.

## Acceptance criteria

- Malformed dates, amounts, missing required headers, and repeated required headers fail with clear errors.
- Quoted CSV commas and blank descriptions are handled without losing records.
- Monthly reports include category debits, credits, net totals, every transaction, uncategorized rows, and duplicate groups.
- Tests cover signed amounts, refunds, empty months, CSV edge cases, categorization, and Markdown escaping.

## Open product questions

- The participant confirmed tax/expense summaries as the problem area; the preferred output (monthly, annual, or tax-preparer export) is still undecided.
- No real statement sample or sanitized bank-specific header set has been provided, so bank-specific CSV adaptations are not assumed.
