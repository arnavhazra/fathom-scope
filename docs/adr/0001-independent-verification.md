# ADR 0001: Verify generated artifacts independently

## Decision

Generated SOW, SQL, workflow, and implementation artifacts are checked by separate deterministic verifiers rather than by the compiler that produced them.

## Consequences

Some generated batches are blocked. That is preferable to treating generation success as evidence of correctness.

## Alternatives rejected

Single-pass generation was rejected because compiler blind spots would also become verifier blind spots.
