# ADR 0002: Diff a defined TypeScript subset

## Decision

The public-contract guard parses a documented subset of TypeScript exports and catch-site behavior instead of claiming full language coverage.

## Consequences

The check is deterministic and explainable, but it is not a replacement for the TypeScript compiler or API extractor in a large monorepo.

## Alternatives rejected

A full compiler dependency was rejected for this small public demo because the contract being demonstrated is the regression gate, not general-purpose TypeScript analysis.
