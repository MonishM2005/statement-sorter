# Design: local expense statement summarizer

## Architecture

```mermaid
flowchart LR
  CSV[Statement CSV] --> CLI[CLI file and option handling]
  RULES[Editable rules.json] --> CLI
  CLI --> PARSE[Parse and validate rows]
  PARSE --> MATCH[Apply first matching user rule]
  MATCH --> MONTH[Select each month]
  MONTH --> SUMMARY[Aggregate exact paise; retain rows; flag duplicates, uncategorized rows, and recurring candidates from history]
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
- Aggregate using exact integer paise (`bigint`), avoiding floating-point rounding. For a selected month, inspect only earlier and same-month debits for a conservative recurring-pattern candidate. Show debits as positive outflow totals, credits as positive inflow totals, and net as signed movement.
- Flag exact duplicate groups but retain every transaction; do not silently delete records.
- Keep statements and generated reports on the user’s machine. Git contains synthetic examples only.
- Category labels are user choices. The program does not decide tax treatment, deductible status, or tax liability.

## Acceptance criteria

- Malformed dates, amounts, missing required headers, and repeated required headers fail with clear errors.
- Quoted CSV commas and blank descriptions are handled without losing records.
- Monthly reports include category debits, credits, net totals, every transaction, uncategorized rows, duplicate groups, and recurring-pattern candidates when three matching monthly debits are available.
- Tests cover signed amounts, refunds, empty months, CSV edge cases, categorization, and Markdown escaping.

## Recurring-candidate heuristic

- Group negative transactions by trimmed, whitespace-collapsed, case-insensitive exact description. Ignore repeated identical rows for the detector while retaining them in reports.
- Flag a possible recurring debit only after three debits occur 25 to 35 days apart, with the three amounts within 10% of their median. Use only transactions dated on or before the report month.
- Label these as candidates for manual review, never confirmed subscriptions or tax classifications. Require several months of statement history; no external data or machine-learning inference is used.

## Open product questions

- The participant chose monthly review improvements and selected recurring expense/subscription flags as the next feature. The preferred criteria and amount tolerance may be refined after reviewing the synthetic example.
- No real statement sample or sanitized bank-specific header set has been provided, so bank-specific CSV adaptations are not assumed.
