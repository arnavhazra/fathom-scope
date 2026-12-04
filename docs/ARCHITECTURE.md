# Architecture

FathomScope separates discovery compilation from independent artifact verification and public-contract drift checks.

```mermaid
flowchart LR
  transcript[Discovery transcript] --> compiler[Scope compiler]
  compiler --> sow[Statement of work]
  compiler --> sql[Supabase SQL artifact]
  compiler --> dag[n8n workflow artifact]
  compiler --> swarm[Implementation tasks]
  swarm --> gates[Independent verification gates]
  source[TypeScript public API source] --> diff[AST export diff]
  diff --> blocked[Blocked or accepted contract change]
```

## Boundaries

- `lib/` owns deterministic compilation, SQL parsing, verification, and export-diff logic.
- `app/api/` is a thin transport layer over those functions.
- `components/` presents the three-stage operator workflow.
- `scripts/self-check.ts` is the regression harness for margin, schema, gate, export, and error-propagation behavior.

## Failure handling

Schema mismatches, margin breaches, removed exports, and mutated catch behavior produce blocked states. The compiler does not silently coerce unknown client requirements into approved implementation scope.
