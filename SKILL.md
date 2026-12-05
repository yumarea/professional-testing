---
name: professional-testing
description: >-
  Plan, execute, and report structured verification with stable Case IDs, shared context, minimal AI
  execution packets, digest-bound PASS/FAIL evidence, automatic NOT_RUN tracking, and separate
  automated vs simulated-human vs real-user reporting.
---

# Professional Testing

Treat testing as an evidence-bound engineering deliverable rather than an unversioned prose summary.

## When to use

- Testing, verifying, QA-checking, or accepting a product behavior across browser, API, device, terminal, or mixed drivers.
- Planning automated verification, AI-simulated-human walkthroughs, or real-user research cohorts.

## When not to use

- Do not treat a bare compile, typecheck, or lint pass as behavioral QA or human simulation.
- Do not contact, recruit, record, or compensate real users without explicit customer authorization, privacy, and retention boundaries.

## Required boundaries

- **Stable Case IDs & shared context**: Keep `<SCOPE>-TC-###` IDs immutable once published; store actors, environments, and test data once in `shared` and load only selected cases per packet.
- **Evidence before PASS/FAIL**: `PASS` and `FAIL` require existing artifact files with recorded digest and byte size; omitted selected or unselected cases become `NOT_RUN`.
- **Idempotent session ledger**: Same `sessionId` replay with identical digest returns `already-recorded`; changed results under the same `sessionId` must be rejected.
- **Strict evidence separation**: Report `automated`, `ai-simulated-human`, `manual-professional`, and `real-user` evidence separately; simulation never substitutes for real-user validation.

## Workflow and templates

1. Follow [the standalone testing workflow](references/workflow.md).
2. Author manifests with [test-cases-manifest.v2.json](assets/test-cases-manifest.v2.json), slice packets with [execution-packet.json](assets/execution-packet.json), and record sessions in [result-ledger.json](assets/result-ledger.json).
3. If the repository uses AICG, optionally run the commands in [the AICG integration](references/aicg.md).
