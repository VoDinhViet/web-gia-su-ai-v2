# AGENTS.override.md (routes scope)

Applies to `src/routes` and nested route files.

## Critical Rule

- Route filenames are part of TanStack file-based routing.
- Do not rename files under `src/routes` unless the task explicitly asks to change URL structure.

## Route Change Checklist

- Keep `createFileRoute(...)` path aligned with file intent.
- Preserve auth/layout group semantics in `(auth)` and `(authed)` folders.
- After route edits, ensure generated route tree is updated if required by tooling.
- Verify navigation links still point to valid route paths.

## Safety

- Prefer additive route changes over broad refactors.
- Avoid moving route files across groups unless necessary.

