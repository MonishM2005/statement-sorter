# Runnable release evidence

- Tag: `v1.0.0`
- Source commit: `6016cfad5a073a4e72bd9b4e6e9931b2db5ab332`
- Published release: https://github.com/MonishM2005/statement-sorter/releases/tag/v1.0.0
- Workflow: https://github.com/MonishM2005/statement-sorter/actions/runs/47094099479 (completed successfully)
- Asset: `statement-sorter-1.0.0.tgz` (5,357 bytes; SHA-256 `f60152a9080dd2ad0619f51f1a572b3ee076bec6d8ff385bdc6194605b852da6`)
- Smoke test: downloaded the public release asset, installed it in a clean temporary directory on Windows with Node.js 26.14.0/npm 11.21.3, and ran it on the synthetic sample CSV.
- Verified output sections: category debits, credits, net, transaction ledger, and duplicate group.
- Input was synthetic. No real bank statement was uploaded or committed.


## Version 1.1.0 - recurring-debit review candidates

- Tag: `v1.1.0`
- Source commit: `07849284c728192fd87dd125f767ed3530785b81`
- Published release: https://github.com/MonishM2005/statement-sorter/releases/tag/v1.1.0
- Release workflow: https://github.com/MonishM2005/statement-sorter/actions/runs/47099445540 (completed successfully)
- Main-branch checks: https://github.com/MonishM2005/statement-sorter/actions/runs/47099330687 (completed successfully)
- Asset: `statement-sorter-1.1.0.tgz` (6,608 bytes; SHA-256 `D8515A5BA433BAD60BB09930859AD99B045322240EB58A202D3EC73A1FFD0B9E`)
- Verification: downloaded the public release in Windows, installed it into a clean temporary directory, and ran it against the synthetic three-month statement. The November report showed the expected Subscriptions candidate and three charge dates.


## Version 1.2.0 - explicit recurring merchant aliases

- Tag: `v1.2.0`
- Source commit: `e6d36019f8e855131995a86cbbcccb3262626c0b`
- Published release: https://github.com/MonishM2005/statement-sorter/releases/tag/v1.2.0
- Main checks: https://github.com/MonishM2005/statement-sorter/actions/runs/47102015067 (success)
- Release workflow: https://github.com/MonishM2005/statement-sorter/actions/runs/47102154228 (success)
- Asset: `statement-sorter-1.2.0.tgz` (6,848 bytes; SHA-256 `CB8D765FBA68AA5F3582038651855E339E1BAC12F5AD093CAD53FD695867AFEF`)
- Verification: downloaded and installed the public asset into a clean Windows temporary directory, then ran it against the synthetic three-month statement. The November report grouped three changing reference suffixes under the explicit `Streaming service` alias.


## Version 1.3.0 - generic bank CSV import

- Tag: `v1.3.0`
- Source commit: `81da39c2462e326f2a528b7793b18c4ff78979db`
- Published release: https://github.com/MonishM2005/statement-sorter/releases/tag/v1.3.0
- Main checks: https://github.com/MonishM2005/statement-sorter/actions/runs/47104861829 (success)
- Release workflow: https://github.com/MonishM2005/statement-sorter/actions/runs/47105047433 (success)
- Asset: `statement-sorter-1.3.0.tgz` (8.09 KB; GitHub SHA-256 `60d80233989cf142fd827df583561643b61205e17100ad2dfb4158b9c35c7fc2`)
- Verification: clean npm install, 19 tests, lint, typecheck, build, synthetic CLI report, and zero audit vulnerabilities passed. Downloaded the actual public asset, verified its SHA-256 against GitHub's displayed digest, installed it in an isolated Windows temp directory with npm, and ran the CLI against the synthetic bank-style CSV. The November output contained the expected 9 transactions and `Streaming service` recurring candidate.
