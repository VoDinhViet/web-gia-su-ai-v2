# AGENTS.md

Project-level instructions for coding agents in this repository.

## Goal

- Keep code quality high and changes reviewable.
- Follow a consistent naming, structure, and delivery workflow.
- Prefer minimal, safe changes that preserve behavior unless requested.

## Stack

- Package manager: `pnpm`
- Frontend: React + TypeScript + TanStack Start/Router
- Styling: Tailwind CSS
- Testing: Vitest
- Lint/format: ESLint + Prettier

## Source of Truth

- `docs/engineering-rules-workflow.md`
- `CONTRIBUTING.md`

When there is a conflict, follow the more specific rule in nearest scope `AGENTS.override.md`.

## Naming Rules

- Folders: `kebab-case`
- Files: `kebab-case`
- Shared type files: `kebab-case.types.ts`
- Component/type symbols in code: `PascalCase`
- Function/variable symbols in code: `camelCase`

## Coding Rules

- Use TypeScript strictly; avoid `any` unless justified.
- Keep components focused; extract repeated config/data into separate files.
- Do not add dead code or commented-out code blocks.
- Add comments only for non-obvious logic.
- Prefer existing shared UI components before creating new ones.

## Imports

- Prefer alias imports with `#/...`.
- Keep type imports explicit with `import type`.
- Keep import groups ordered: third-party -> internal alias -> relative.

## Routing

- This repo uses TanStack file-based routing.
- Route files in `src/routes` are path-sensitive; do not rename route files unless explicitly requested.

## Workflow

1. Create branch from `main`:
   - `feature/<scope>`
   - `fix/<scope>`
   - `chore/<scope>`
2. Implement scoped changes.
3. Validate before PR:
   - `pnpm lint`
   - `pnpm test`
   - `pnpm build`
4. Open PR with clear summary, linked issue/ticket, and screenshots for UI changes.

## Definition of Done

- Naming conventions are respected.
- Lint/test/build pass for changed scope.
- Behavior changes are intentional and documented.
- Docs are updated when needed.

