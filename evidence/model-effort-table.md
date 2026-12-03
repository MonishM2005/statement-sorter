# Model and reasoning-effort record

Record only model/effort settings visible in Codex. The task context identifies GPT-6; it does not expose a reasoning-effort setting. The lifecycle names below are the participant-authorized project map, not confirmed official workshop labels.

| Date | Project lifecycle stage | Model | Reasoning effort | Why this fit | Deliverable / result |
| --- | --- | --- | --- | --- | --- |
| 2026-12-03 | Build, Test, Review | GPT-6 (Codex, system-reported) | Not exposed | The environment supplied the model; no effort selector was visible | Foundation CLI, tests, lint, typecheck, synthetic report, and hosted CI passed. |
| 2026-12-03 | Build, Test, Document | GPT-6 (Codex, system-reported) | Not exposed | Focused the output on auditable expense review | Added the categorized ledger and explicit tax boundary. |
| 2026-12-03 | Build, Test, Document | GPT-6 (Codex, system-reported) | Not exposed | Show refunds and outgoing expenses without hiding net movement | Added debit, credit, and net totals with mixed-sign and empty-month tests. |
| 2026-12-03 | Build, Test, Review | GPT-6 (Codex, system-reported) | Not exposed | Avoid ambiguity before calculating totals | Reject duplicate required CSV headers and add regression coverage. |
| 2026-12-03 | Automate, Test, Document | GPT-6 (Codex, system-reported) | Not exposed | Deliver and verify an installable package | Published and Windows-smoke-tested v1.0.0. |
| 2026-12-03 | Plan, Design, Document | GPT-6 (Codex, system-reported) | Not exposed | Turn the participant-delegated lifecycle choice into reviewable evidence | Added the selected eight-stage map and architecture record. |
| 2026-12-03 | Build, Test, Review | GPT-6 (Codex, system-reported) | Not exposed | Avoid floating-point drift in rupee aggregation | Switched to exact integer paise; 14 tests passed and main CI was green. |
| 2026-12-03 | Understand, Build, Test, Document, Automate | GPT-6 (Codex, system-reported) | Not exposed | Address the participant-selected recurring-charge review need with an explainable signal | Added conservative recurring-debit candidates, research/limitations, 16 tests, and released v1.1.0 with successful CI and Windows asset smoke test. |

| 2026-12-03 | Build, Test, Document | GPT-6 (Codex, system-reported) | Not exposed | Support merchant references that vary across monthly statement rows without grouping broad categories | Added optional per-rule recurringKey, changing-reference regression coverage, and synthetic demo; 17 tests and v1.2.0 CI/release passed. A separate CSV import-mapping milestone is in progress. |

| 2026-12-03 | Build, Test, Document, Automate | GPT-6 (Codex, system-reported) | Not exposed | Reduce import friction without claiming bank-specific compatibility that has not been validated | Added generic bank-header/date/debit-credit mapping and synthetic export fixture; 19-test clean-install gate, lint, typecheck, build, audit, and actual public v1.3.0 asset checksum/install/CLI smoke passed; hosted main and release workflows passed. |
| 2026-12-03 | Build, Test, Review, Document | GPT-6 (Codex, system-reported) | Not exposed | Make each generated monthly report easier to review and clarify the local CSV workflow | Added count-based review checklist and Windows CSV guidance; 19 tests, lint, typecheck, CLI build, synthetic multi-month run, and zero-vulnerability audit passed. |

## Workshop guidance if later supplied

No canonical stage list or model-effort guidance has been supplied by the participant. The project map and unavailable model settings are recorded honestly above.

## Selection rule for future sessions (not retrospective)

When the Codex surface offers a choice, start ordinary coding and feature work at medium effort; use higher effort for unusually complex debugging, architecture, or security review only when the quality need justifies the added time. OpenAI's current model-selection guidance recommends GPT-6.2 Sol for most Codex coding work, GPT-6.2 Astra for complex projects, and GPT-6 Luna for small repeatable tasks. Treat this as a starting point and compare results, not as a setting used in earlier sessions. [OpenAI model-selection guidance](https://developers.openai.com/api/docs/guides/model-selection) and [reasoning-effort guidance](https://developers.openai.com/api/docs/guides/reasoning).
