# Model and reasoning-effort record

Record only model/effort settings actually visible in Codex. Use the project’s chosen stages from evidence/lifecycle-evidence.md without claiming they are official workshop terms; add official guidance if the participant later receives it.

| Date | Project lifecycle stage | Model | Reasoning effort | Why this setting | Deliverable / result |
| --- | --- | --- | --- | --- | --- |
| 2026-12-03 | Build, Test, Review; chosen map | GPT-6 (Codex, system-reported) | Not exposed in task context | The environment supplied the model; effort was not visible | Initial run: 13 tests; later precision and recurrence improvements are recorded below. CI passed on ca665a0. |

| 2026-12-03 | Build, Test, Document | GPT-6 (Codex, system-reported) | Not exposed in task context | Focused the report on auditable expense review; effort setting remained unavailable | Added categorized transaction ledger and explicit tax boundary after participant identified tax/expense summaries as the target |

| 2026-12-03 | Build, Test, Document | GPT-6 (Codex, system-reported) | Not exposed in task context | Made refunds and outgoing expenses visible as separate figures without hiding net cash movement | Added per-category debit, credit, and net totals; mixed-sign and zero-month tests pass |

| 2026-12-03 | Build, Test, Review | GPT-6 (Codex, system-reported) | Not exposed in task context | Avoid silent ambiguity before calculating expense totals | Reject duplicate required CSV headers and add regression coverage |

| 2026-12-03 | Automate, Test, Document | GPT-6 (Codex, system-reported) | Not exposed in task context | Provide a durable one-click download and verify the same artifact users will install | Published v1.0.0 with GitHub Actions; downloaded and smoke-tested release tarball on Windows |

| 2026-12-03 | Plan, Design, Document | GPT-6 (Codex, system-reported) | Not exposed in task context | Translate the participant-delegated lifecycle choice into reviewable project architecture and stage evidence | Added the selected eight-stage map and local data-flow/design record without claiming organizer wording |


| 2026-12-03 | Build, Test, Review, Document | GPT-6 (Codex, system-reported) | Not exposed in task context | Make recurring-expense detection deterministic, explainable, and conservative for the monthly-review goal | Participant selected recurring expense/subscription flags; local 16-test clean install and package smoke passed; v1.1.0 workflows passed and its public tarball smoke-tested on Windows |

## Workshop guidance if later supplied
No canonical stage list or model-effort guidance was supplied in the participant’s materials. The project’s chosen stage framework and visible model/effort records are documented above.
| 2026-12-03 | Build, Test, Review, Document | GPT-6 (Codex, system-reported) | Not exposed in task context | Make recurring-expense detection deterministic, explainable, and conservative for the monthly-review goal | Participant selected recurring expense/subscription flags; 16 tests, lint, typecheck, build, synthetic monthly reports, and audit passed locally |
