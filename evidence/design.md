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
  SUMMARY --> REPORT[Render Markdown review checklist, totals, and transaction ledger]
  REPORT --> LOCAL[Write reports locally]
```

## Module boundaries

- `src/cli-args.ts` validates user-facing options without file I/O.
- `src/cli.ts` reads local input, chooses months, and writes reports.
- `src/core.ts` parses CSV and rules, categorizes transactions, computes monthly debit/credit/net totals, detects duplicates, and renders Markdown.
- `rules.json` is an ordered, user-editable keyword-to-category list; the first case-insensitive match wins. An optional per-rule `recurringKey` can group changing reference IDs for a merchant without merging an entire broad category.

## Data and privacy decisions

- Accept common generic date and description/narration aliases with either a signed amount column or separate debit/credit columns. Unknown extra columns such as balance and reference IDs are ignored. Duplicate occurrences of the same recognized header are rejected; if signed and split amount modes coexist, reject the ambiguity.
- Normalize ISO or day-first DD/MM/YYYY, DD-MM-YYYY, and DD-MMM-YYYY dates to ISO; accept INR amounts with no more than two decimal places. Negative values are debits; positive values are credits.
- Aggregate using exact integer paise (`bigint`), avoiding floating-point rounding. For a selected month, inspect only earlier and same-month debits for a conservative recurring-pattern candidate. Show debits as positive outflow totals, credits as positive inflow totals, and net as signed movement.
- Flag exact duplicate groups but retain every transaction; do not silently delete records.
- Keep statements and generated reports on the user’s machine. Git contains synthetic examples only.
- Category labels are user choices. The program does not decide tax treatment, deductible status, or tax liability.

## Acceptance criteria

- Malformed dates/amounts, missing required headers, duplicate recognized headers, and ambiguous amount modes fail with clear errors.
- Quoted CSV commas and blank descriptions are handled without losing records.
- Monthly reports start with a review checklist that counts uncategorized transactions, duplicate groups, and recurring candidates and gives a conservative next step for each; they include category debits, credits, net totals, every transaction, and the detailed finding sections.
- Tests cover signed amounts, refunds, empty months, CSV edge cases, categorization, and Markdown escaping.

## Recurring-candidate heuristic

- Group negative transactions by a rule-provided `recurringKey` when set; otherwise use the trimmed, whitespace-collapsed, case-insensitive exact description. Ignore repeated identical rows for the detector while retaining them in reports.
- Flag a possible recurring debit only after three debits occur 25 to 35 days apart, with the three amounts within 10% of their median. Use only transactions dated on or before the report month.
- Label these as candidates for manual review, never confirmed subscriptions or tax classifications. Require several months of statement history; no external data or machine-learning inference is used.

## Open product questions

- The participant chose monthly review improvements and selected recurring expense/subscription flags. A per-rule alias was added for changing transaction reference IDs; the heuristic and amount tolerance remain explicit and may be refined with sanitized user examples.
- No real statement sample or sanitized bank-specific header set has been provided, so bank-specific CSV adaptations are not assumed.
