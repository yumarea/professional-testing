# Optional AICG Integration

Use these commands inside an AICG-governed repository. Outside AICG, apply [the standalone workflow](workflow.md) directly with the JSON templates in `assets/`.

## CLI commands

1. Initialize a schema-v2 manifest:
   ```sh
   aicg delivery test-case init . --scope ACCOUNT --format aicg-json-v2 --output docs/ai/testing --yes
   ```
2. Validate manifest structure, shared references, and coverage dimensions:
   ```sh
   aicg delivery test-case validate . --manifest docs/ai/testing/ACCOUNT-test-cases.json
   ```
3. Extract a minimal AI execution packet:
   ```sh
   aicg delivery test-case select . --manifest docs/ai/testing/ACCOUNT-test-cases.json --cases ACCOUNT-TC-001 --output reports/testing/ACCOUNT-packet.json
   ```
4. Record digest-bound external results into the idempotent ledger and render the report:
   ```sh
   aicg delivery test-case record . --manifest docs/ai/testing/ACCOUNT-test-cases.json --packet reports/testing/ACCOUNT-packet.json --results reports/testing/ACCOUNT-external-results.json
   ```

## Boundaries

- Note that legacy top-level `aicg test-case` is deprecated in favor of `aicg delivery test-case`.
- Recorded evidence digests bind file bytes on disk; they do not prove an external harness was free of mocks or covered unexecuted assertions.
