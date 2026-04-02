# AGENTS.override.md (ui components scope)

Applies to `src/components/ui` shared design-system components.

## Priority

- Preserve backward compatibility for public component APIs when possible.
- Avoid breaking prop names/signatures without explicit request.

## Design System Rules

- Reuse existing primitives and patterns already present in this folder.
- Keep components composable and style overrides predictable.
- Prefer utility-first classes and existing helper utilities.

## Change Discipline

- Keep UI primitive changes minimal and isolated.
- If a primitive behavior changes, verify all known call sites in `src/components`.
- Do not introduce app-specific business logic into shared UI primitives.

