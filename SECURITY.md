# Security policy

## Reporting

Email security concerns to work.arvhaz@gmail.com with the affected route and a reproduction. Do not attach real client discovery recordings, customer schemas, or private repository diffs.

## Scope

This repository is a deterministic local demonstration of scope compilation and public-contract verification. It ships no Fathom, Supabase, n8n, GitHub, or model-provider credentials. A live deployment must add authenticated operator access, tenant-scoped storage, retention controls, provider secret management, and append-only audit state before handling client confidential material.

## Boundary

The export guard detects a defined TypeScript subset and verifies scope artifacts against independent rules. It is a control layer, not legal review, security review, or proof that generated implementation scope is correct.
