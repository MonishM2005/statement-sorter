# Initial specification

## Confirmed problem focus

The participant selected tax/expense summaries, monthly review improvements, and recurring expense/subscription flags. The participant authorized public research or agent-selected problem framing rather than supplying a personal annoyance. The team frames the need as a hypothesis: month-end statement readers may benefit from a local signal that surfaces repeated charges for manual review. Supporting sources and limitations are in evidence/problem-research.md. Direct participant usability feedback and sanitized bank-specific examples remain pending.

## Inputs

CSV with recognized date and description/narration headers plus a signed amount or debit/credit columns; dates may be ISO or supported day-first formats; ordered JSON keyword/category rules with an optional recurrence alias; optional month, rules path, and output path.

## Outputs

A monthly Markdown report with a count-based review checklist and suggested next steps; category debit, credit, and net totals; a transaction-level review ledger; transaction count; uncategorized rows; duplicate groups; and possible recurring monthly debit candidates when sufficient history exists. Category names are user-defined and do not determine tax treatment.

## Privacy and scope

Processing runs locally. The public repository and CI use synthetic statement data only. The tool does not upload statement data or provide tax classifications, deduction eligibility, or tax calculations.

## Recurring pattern review

- Use only negative amounts, and only statement rows dated on or before the selected report month.
- Require three monthly charges with the same normalized description or explicit rule-level recurringKey, 25-to-35-day gaps, and amounts within 10% of the median.
- Treat the result as a manual-review signal, not proof of a subscription or tax treatment. A single-month statement has insufficient history.

## Edge cases

- Duplicate key: normalized date + trimmed case-insensitive description + amount. List every row in a duplicate group; drop nothing.
- Keep negative debits and positive credits signed; show debit outflows, credit inflows, and net separately.
- Keep blank descriptions and show them as uncategorized.
- Support quoted CSV commas and common generic bank header aliases; reject malformed dates, nonnumeric amounts, ambiguous signed/split amount columns, missing required headers, and duplicate recognized headers clearly.
- An explicitly selected empty month produces a zero-total report.

## Current project stage outputs

1. Understand — confirm the actual annoyance and success measure with the participant.
2. Plan — define the input contract, local-only boundary, and current acceptance criteria.
3. Design — record architecture and data flow in evidence/design.md.
4. Build — implement the local CLI, ordered rules, summaries, ledger, and duplicate flags.
5. Test — cover parser, categorization, reporting, and CLI errors with synthetic fixtures.
6. Review — inspect output, privacy boundaries, static checks, and dependency audit.
7. Document — maintain Windows setup and evidence files.
8. Automate — run CI, scheduled synthetic report generation, and versioned package releases.
