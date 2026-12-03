# Contest plan

- Working window supplied by participant: 2026-12-03 20:00 IST through 2026-12-31 23:59 IST.
- Contest brief supplied by the participant lists an eight-stage build from Understand through Automate, the scoring weights, and required repo/evidence/runnable-release deliverables. The public landing page reviewed on 2026-12-03 confirms the invite carries the session date/slot and says submissions remain open for a short window afterward, but it does not publish the eight canonical lifecycle labels, participant-specific cutoff, or the supplied scoring breakdown. Check the invite/dashboard for the exact cutoff; do not claim the chosen labels are official. [Public contest page](https://www.geeksforgeeks.org/build-with-codex).
- Required: public GitHub repo, commit history, AGENTS.md, Codex Evidence Pack, and a live URL or runnable release.
- Project: statement-sorter CLI for user-defined tax/expense review, with synthetic demo data.
- Runnable release: [GitHub Release v1.3.0](https://github.com/MonishM2005/statement-sorter/releases/tag/v1.3.0), published with an installable CLI tarball. It includes generic bank CSV header aliases and split debit/credit support, exact-paise aggregation, recurring-debit review candidates, and explicit merchant aliases for changing reference IDs.
- Final checks: document all eight stages with real evidence; clean install; tests, lint, and typecheck pass; sample report generated; public repo contains no real financial data; runnable release instructions documented.
- Weekly plan:
  - Dec 3-7: Understand the annoyance, confirm user needs, define boundaries and acceptance criteria.
  - Dec 8-14: Implement CSV parsing, editable rules, categorization, duplicates, and monthly summaries.
  - Dec 15-21: Harden edge cases, improve tests and docs, review privacy and usability.
  - Dec 22-31: Finish automation, capture stage/model evidence, run release checks, publish a runnable release, and submit.
- Chosen lifecycle map: Understand, Plan, Design, Build, Test, Review, Document, Automate. These project labels are not claimed as official workshop wording; update the mapping if canonical names become available.
