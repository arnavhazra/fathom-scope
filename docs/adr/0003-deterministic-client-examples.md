# ADR 0003: Keep client examples deterministic

## Decision

Discovery recordings and export scenarios are checked in as local demo data rather than pulled from Fathom, GitHub, Supabase, or n8n accounts.

## Consequences

Reviewers can reproduce every result without secrets. Metrics are compiler and guard outcomes for these scenarios, not client production outcomes.

## Alternatives rejected

Live account integration was rejected because confidential discovery calls and customer repositories do not belong in a public zero-key demo path.
