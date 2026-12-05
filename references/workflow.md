# Professional Testing Workflow

## 1. Accept handoff and confirm scope

1. Start from an explicit handoff artifact (requirements, contracts, development documentation, or code risks), never an unversioned prose summary.
2. Confirm scope ID, baseline version, target environments, stop conditions, and whether simulated-human testing is requested (do not block safe automated tests on optional human-simulation preferences).

## 2. Author the schema-v2 manifest

1. Populate `shared.actors`, `shared.environments`, and `shared.data` (using `secretEnv` names, never raw secrets).
2. Write cases using `<SCOPE>-TC-###` IDs, `priority` (`P0`–`P3`), `layer`, `tags`, `sourceIds`, `ctx`, `pre`, `steps`, `final`, `evidence`, `cleanup`, and `automation` (`agent`, `command`, or `manual`).
3. Record explicit decisions (`COVERED`, `PARTIAL`, `GAP`, `NOT_APPLICABLE`) across all 15 coverage dimensions (`smoke`, `functional`, `boundary`, `extreme`, `negative_input`, `state_transition`, `authorization_isolation`, `contract`, `persistence`, `concurrency_idempotency`, `resilience_recovery`, `compatibility`, `performance_capacity`, `accessibility_usability`, `deployment_rollback`).

## 3. Select a minimal AI execution packet

1. Filter cases by Case ID, priority, tag, or driver (`browser`, `api`, `device`, `terminal`, `mixed`).
2. Copy only referenced actors, environments, and data into the packet, binding `manifestSha256` and `packetDigest` so the executing agent never wastes context on unrelated cases.

## 4. Execute and record evidence-bound results

1. Execute selected cases and save concrete logs/screenshots/traces inside the configured evidence directory.
2. Record results (`PASS`, `FAIL`, `BLOCKED`, `SKIPPED`) with `classification` (`automated`, `ai-simulated-human`, `manual-professional`, or `real-user`). Every `PASS` and `FAIL` must cite existing readable evidence files.
3. Fill every omitted manifest case as `NOT_RUN`.
4. Append sessions to the ledger idempotently: identical `sessionDigest` replays cleanly; conflicting payloads under the same `sessionId` fail closed.

## 5. Render ledger-derived reports

1. Compute status counts (`PASS`, `FAIL`, `BLOCKED`, `SKIPPED`, `NOT_RUN`) directly from the recorded session:
   - Any `FAIL` -> `NO-GO`
   - Any `BLOCKED` or `NOT_RUN` -> `NOT ASSESSED`
   - Otherwise -> `GO`
2. Report automated checks, simulated-human walkthroughs, and real-user findings in separate sections. If simulated-human or real-user work is needed, recommend roles/cohorts without fabricating identities or claiming recruitment occurred.
