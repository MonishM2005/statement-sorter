# Dependency security review

- Checked: 2026-12-03
- Local runtime: Node.js 26.14.0, npm 11.21.3
- Initial audit: 7 findings (4 moderate, 1 high, 2 critical). Findings came from csv-parse 5.x and the Vitest 2 / Vite 5 test toolchain.
- Changes: upgraded csv-parse to 7.x, Vitest to 5.x, and its Vite peer to 8.x; declared supported Node engine versions.
- Verification: clean npm ci; npm audit --audit-level=low reported 0 vulnerabilities; tests, lint, typecheck, build, sample run, package creation, and isolated package smoke install passed. GitHub Actions also passed on the release commit and uploaded both artifacts.
- npm 11 install-script notice: esbuild 0.28.2 remains unapproved by the project allowScripts policy. The clean install and commands passed without changing that persistent policy.

Advisories consulted: [csv-parse prototype replacement advisory](https://github.com/adaltas/node-csv/security/advisories/GHSA-8cw4-87c7-c6xx), [Vitest arbitrary file access advisory](https://github.com/vitest-dev/vitest/security/advisories/GHSA-5xrq-8626-4rwp).


## Git-history privacy check

- Reviewed committed file paths across reachable history; the only committed CSV path is the intentionally synthetic `data/sample-statement.csv`.
- A targeted diff scan found no common private-key/token markers and no 9-to-18-digit identifiers in committed CSV changes. This is a focused check, not a substitute for a full external secret scanner.
- Added ignore rules for statement CSVs and local .tgz archives by default; retained the already tracked synthetic fixture.
- The untracked local `data/indian-sample-statement.csv` was not opened, staged, or uploaded.
