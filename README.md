# statement-sorter

Sorting bank and UPI statements into categories every month is tedious and error-prone. This local Node.js and TypeScript CLI applies editable merchant rules, flags duplicates and uncategorized rows, and writes a Markdown summary.

The repository uses synthetic transactions only. The tool runs locally and does not upload statement data.

## Quick start on Windows

Install Node.js 22 or newer, then open a new PowerShell window:

    cd C:\Users\monis\statement-sorter
    npm install
    npm test
    npm run typecheck
    npm start -- data/sample-statement.csv

The report is written under reports. CSV headers are date,description,amount; dates use YYYY-MM-DD. Amounts are signed: negative means debit and positive means credit. Quoted commas in descriptions are supported.

Edit rules.json to change categories. Rules are checked in order, case-insensitively; the first keyword match wins. Duplicate identity uses date, normalized description, and amount. Reports retain every transaction.

## Contest evidence

The contest asks for work across eight lifecycle stages, from Understand through Automate, and a Codex Evidence Pack recording stages, models, and reasoning effort. See evidence/ and the rubric evidence map. Add the exact stage names and settings from your workshop; this repository leaves unknown details unfilled.

The contest timeline is one month from the workshop day. Record the workshop date and submission deadline in evidence/contest-plan.md.

## Privacy

Use synthetic CSVs in the public repository. Keep personal statements outside this folder and never commit them.
