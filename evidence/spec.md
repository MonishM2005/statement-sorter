# Initial specification

## Confirmed problem focus

The participant selected tax/expense summaries as the problem area. The exact monthly annoyance, a sanitized example description, and the preferred final output format (monthly review, annual totals, or tax-preparer export) have not yet been supplied. Keep those details open rather than inventing them.

## Inputs

CSV with date, description, and amount columns; ordered JSON keyword/category rules; optional month, rules path, and output path.

## Outputs

A monthly Markdown report with category debit, credit, and net totals; a transaction-level review ledger; transaction count; uncategorized rows; and duplicate groups. Category names are user-defined and do not determine tax treatment.

## Privacy and scope

Processing runs locally. The public repository and CI use synthetic statement data only. The tool does not upload statement data or provide tax classifications, deduction eligibility, or tax calculations.

## Edge cases

- Duplicate key: normalized date + trimmed case-insensitive description + amount. List every row in a duplicate group; drop nothing.
- Keep negative debits and positive credits signed; show debit outflows, credit inflows, and net separately.
- Keep blank descriptions and show them as uncategorized.
- Support quoted CSV commas; reject malformed dates, nonnumeric amounts, missing required headers, and duplicate required headers clearly.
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
