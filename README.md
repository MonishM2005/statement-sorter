# statement-sorter

Sorting bank and UPI statements into categories every month is tedious and error-prone. This local Node.js and TypeScript CLI applies editable merchant rules, flags duplicates, uncategorized rows, and possible recurring monthly debits when enough history is available, and writes a Markdown summary with a transaction-level ledger for review.

The repository uses synthetic transactions only. The tool runs locally and does not upload statement data.

## Problem and scope

This project explores a month-end review problem: repeated charges can be hard to notice among one-off transactions. The signal is a local, retrospective candidate for manual review, not a subscription detector with certainty, mandate manager, or tax tool. The research and its limitations are documented in [evidence/problem-research.md](https://github.com/MonishM2005/statement-sorter/blob/main/evidence/problem-research.md).

## Quick start on Windows

Install Node.js 22.12+, 24, or 26+, then open a new PowerShell window:

    cd C:\Users\monis\statement-sorter
    npm ci
    npm test
    npm run lint
    npm run typecheck
    npm run build
    npm start -- data/sample-statement.csv

A compiled CLI is written to dist/cli.js. The [latest GitHub Release](https://github.com/MonishM2005/statement-sorter/releases/latest) includes a Windows-installable .tgz package. Download the `.tgz` asset, then run `npm install --global .\statement-sorter-1.2.0.tgz` and `statement-sorter <statement.csv>`. Tags beginning with `v` trigger a security audit, tests, build, and release-package upload. The report is written under reports. Pass --month YYYY-MM to select one month, --rules PATH to select a rule file, or --out PATH to choose the report destination. Invalid flags and missing option values produce clear errors. CSV headers are date,description,amount; dates use YYYY-MM-DD. Amounts are INR and signed: negative means debit and positive means credit. Standard and Indian comma grouping are accepted. Quoted commas in descriptions are supported.

The generated report formats INR totals using Indian digit grouping and separates category debits, credits, and net totals. With at least three months in the CSV, it also flags possible recurring monthly debits using a matching normalized description or an optional explicit recurringKey in rules.json, 25-to-35-day gaps, and amounts within 10% of the median. These are review candidates, not confirmed subscriptions; a single-month CSV cannot show recurrence. Categories are your own expense labels; the report does not determine tax treatment or calculate tax liability. Edit rules.json to change categories. Rules are checked in order, case-insensitively; the first keyword match wins. A rule may set `recurringKey` to group changing reference IDs for the same merchant in recurrence review; use a specific keyword so unrelated charges do not get grouped. Duplicate identity uses date, normalized description, and amount. Reports retain every transaction.

## Contest evidence

The contest asks for work across eight lifecycle stages, from Understand through Automate, and a Codex Evidence Pack recording stages, models, and reasoning effort. See [the chosen lifecycle map](https://github.com/MonishM2005/statement-sorter/blob/main/evidence/lifecycle-evidence.md), [design record](https://github.com/MonishM2005/statement-sorter/blob/main/evidence/design.md), [Codex capability log](https://github.com/MonishM2005/statement-sorter/blob/main/evidence/capability-log.md), and [the rubric evidence map](https://github.com/MonishM2005/statement-sorter/blob/main/evidence/rubric-map.md). The project map is clearly labeled as participant-authorized, not official workshop wording.

The contest timeline is one month from the workshop day. The participant-specific workshop date and deadline are recorded in [the contest plan](https://github.com/MonishM2005/statement-sorter/blob/main/evidence/contest-plan.md).

## Privacy

Use synthetic CSVs in the public repository. Keep personal statements outside this folder and never commit them.
