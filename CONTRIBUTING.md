# Contributing Guide

Tai lieu nay mo ta cach dong gop code cho du an.

## 1. Tai lieu can doc truoc

- `README.md`
- `docs/engineering-rules-workflow.md`

## 2. Setup moi truong

```bash
pnpm install
pnpm dev
```

## 3. Quy trinh lam viec

1. Tao nhanh moi tu `main`:
   - `feature/<ticket-or-scope>`
   - `fix/<ticket-or-scope>`
   - `chore/<scope>`
2. Code theo naming rules va coding rules.
3. Tu kiem tra truoc khi push:

```bash
pnpm lint
pnpm test
pnpm build
```

4. Mo Pull Request theo template.
5. Merge khi da du review.

## 4. Commit convention

Format:

```text
<type>(<scope>): <subject>
```

Types:

- `feat`
- `fix`
- `refactor`
- `test`
- `docs`
- `chore`

Vi du:

- `feat(auth): add otp verification form`
- `fix(users): correct role filter condition`

## 5. Quy tac dat ten nhanh

- Thu muc va file: `kebab-case`
- Type file dung chung: `kebab-case.types.ts`
- Ten component/function/type trong code:
  - Component, Type: `PascalCase`
  - Function, variable: `camelCase`

Luu y: file trong `src/routes` phu thuoc file-based routing cua TanStack, khong doi ten tuy y.

