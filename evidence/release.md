# Runnable release evidence

- Tag: `v1.0.0`
- Source commit: `6016cfad5a073a4e72bd9b4e6e9931b2db5ab332`
- Published release: https://github.com/MonishM2005/statement-sorter/releases/tag/v1.0.0
- Workflow: https://github.com/MonishM2005/statement-sorter/actions/runs/47094099479 (completed successfully)
- Asset: `statement-sorter-1.0.0.tgz` (5,357 bytes; SHA-256 `f60152a9080dd2ad0619f51f1a572b3ee076bec6d8ff385bdc6194605b852da6`)
- Smoke test: downloaded the public release asset, installed it in a clean temporary directory on Windows with Node.js 26.14.0/npm 11.21.3, and ran it on the synthetic sample CSV.
- Verified output sections: category debits, credits, net, transaction ledger, and duplicate group.
- Input was synthetic. No real bank statement was uploaded or committed.
