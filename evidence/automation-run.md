# Hosted automation evidence

- Checked on: 2026-12-03
- Workflow: Checks and synthetic monthly report
- Commit: f2b486ab68d5b9c3d790d2e654b046d75facb00e
- Result: completed successfully
- Uploaded artifacts: statement-sorter-package (5,446 bytes) and synthetic-monthly-report (717 bytes), both not expired
- Run: https://github.com/MonishM2005/statement-sorter/actions/runs/47093069361
- Report input: data/sample-statement.csv (synthetic only)

The workflow ran on a push to main and also has a monthly schedule and manual dispatch. The artifact proves the CLI generated and uploaded a report; it does not prove behavior on real financial statements.
## Latest main-branch verification

- Commit: ca665a070f8240daec41de5e0d7d3cd6a16a2626
- Result: completed successfully
- Run: https://github.com/MonishM2005/statement-sorter/actions/runs/47097480637
- This run verified the exact-paise aggregation change. The recurring-candidate feature was committed on 1b2d726; its main checks passed at https://github.com/MonishM2005/statement-sorter/actions/runs/47099026427. The documentation and research update on 0784928 also passed at https://github.com/MonishM2005/statement-sorter/actions/runs/47099330687. The v1.1.0 release workflow passed at https://github.com/MonishM2005/statement-sorter/actions/runs/47099445540.


## Version 1.2.0 automation

- Main checks for commit e6d36019f8e855131995a86cbbcccb3262626c0b passed: https://github.com/MonishM2005/statement-sorter/actions/runs/47102015067
- Tag release workflow passed and published v1.2.0: https://github.com/MonishM2005/statement-sorter/actions/runs/47102154228
