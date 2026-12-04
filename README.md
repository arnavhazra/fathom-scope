# FathomScope

Discovery-call compilation for fixed-margin software scope, with independent artifact verification and export regression control.

![FathomScope control desk](docs/assets/hero.png)

## Run locally in under 2 minutes

```bash
npm ci
npm run dev
```

Open http://localhost:3000. No API keys or login are required. The app runs in deterministic demo mode with checked-in discovery and contract scenarios.

## Verify

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run smoke
```

`npm test` executes `scripts/self-check.ts`. The suite covers fixed-margin compilation, gate verification, 2 removed public exports, and 3 mutated catch sites across the checked-in scenarios.

## Why this exists

Discovery calls often become implementation work before scope, schema, margin, or public API impact is verified. FathomScope keeps compilation separate from independent acceptance checks so a polished artifact cannot carry an unverified contract forward.

The repository does not connect to live Fathom, Supabase, n8n, or GitHub accounts. Its scope is the deterministic compiler and verification layer.

## System architecture

```mermaid
flowchart LR
  Call[Discovery call] --> Compiler[Scope compiler]
  Compiler --> SOW[SOW and margin]
  Compiler --> SQL[Supabase SQL]
  Compiler --> DAG[n8n workflow]
  Compiler --> Tasks[Implementation tasks]
  Tasks --> Gates[Independent gates]
  Source[Public API source] --> Diff[Export diff guard]
  Diff --> Decision[Blocked or accepted]
```

See `docs/ARCHITECTURE.md` and `docs/adr/` for boundaries and tradeoffs.

## Configuration

| Variable | Required | Default | Purpose |
|---|---:|---|---|
| `FATHOM_ALLOWED_ORIGINS` | No | empty | Comma-separated origins allowed to call JSON endpoints. Empty means same-origin browser use only. |
| `SMOKE_PORT` | No | `3201` | Port used by `npm run smoke`. |

## Layout

| Path | Purpose |
|---|---|
| `lib/` | Compiler, verifiers, SQL parsing, presets, and export diff logic |
| `app/api/` | Thin JSON route handlers |
| `components/` | Three-stage scope and contract desk |
| `scripts/self-check.ts` | Deterministic verification suite |
| `scripts/smoke.mjs` | Boot-and-route smoke check |
| `docs/` | Architecture notes, ADRs, and visual proof |
