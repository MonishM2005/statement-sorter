# Contest rubric evidence map

The participant-supplied contest brief lists five scoring areas and weights. The public landing page does not publish that detailed rubric. This map ties the supplied rubric to evidence we can produce; it is a work plan, not a score guarantee.

| Scoring area | Weight | Evidence to keep in this repo |
| --- | ---: | --- |
| Lifecycle coverage and depth | 30 | One dated entry for each stage in the participant-authorized project map; link a concrete artifact or decision. Clearly distinguish chosen labels from any later-confirmed workshop names. |
| Codex capability use and fit | 25 | evidence/capability-log.md: dated prompt summary, Codex capabilities used, output, participant input/review, and fixes. Record only capabilities actually used. |
| Model and reasoning-effort discipline | 20 | Record actual model and effort per session plus why that setting fit the work. If the UI does not expose a setting, say so rather than guessing. |
| Working result and engineering craft | 15 | Runnable Windows instructions, tests for edge cases, lint, typecheck, CI output, synthetic demo report, and release instructions. |
| Problem value and originality | 10 | A concise, truthful account of the specific monthly annoyance, examples of confusing statement descriptions, and why this CLI helps. Do not invent personal details. |

## Submission evidence checklist
- [x] Public repository and readable commit history
- [x] AGENTS.md and evidence pack
- [x] Eight chosen lifecycle stages documented with dated deliverables; map to canonical names if the workshop supplies them
- [x] Test, lint, typecheck, and sample run recorded
- [x] Runnable release or live URL ([v1.3.0](https://github.com/MonishM2005/statement-sorter/releases/tag/v1.3.0)); public package digest matched and downloaded Windows asset passed install/CLI smoke test
- [x] Privacy review: committed-path history contains only the synthetic statement CSV; a targeted Git-history scan found no common credential markers or 9-18 digit identifiers in CSV changes. Ignore rules now exclude other CSVs and package tarballs by default.
- [ ] Submission completed before the official cutoff (participant action; exact cutoff is invite-specific)
