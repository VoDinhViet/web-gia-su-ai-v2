# Engineering Rules & Workflow

## 1. Muc tieu

- Dong bo cach lam viec trong team.
- Giam loi do khac style, khac quy trinh.
- Tang toc review va release.

## 2. Cong nghe va cong cu bat buoc

- Runtime/package manager: `pnpm`
- Frontend: React + TypeScript + TanStack Start/Router
- Styling: Tailwind CSS
- Lint: ESLint
- Format: Prettier
- Test: Vitest

Script chuan:

```bash
pnpm dev
pnpm test
pnpm lint
pnpm format
pnpm check
pnpm build
```

## 3. Quy tac dat ten

### 3.1 Thu muc

- Dung `kebab-case`.
- Vi du: `src/components/features/users`

### 3.2 File component/hook/utils/types

- Tat ca file dung `kebab-case`.
- Component file: `*.tsx`, ten file viet thuong.
- Hook file: `use-*.ts` hoac `use-*.tsx`.
- Utility/config/constants file: `kebab-case.ts`.
- Type dung chung: `kebab-case.types.ts`.

Vi du:

- `src/components/app-sidebar.tsx`
- `src/components/auth/login-form.tsx`
- `src/components/ui/sidebar.tsx`
- `src/hooks/use-mobile.tsx`
- `src/types/sidebar-nav.types.ts`

### 3.3 Route files (ngoai le)

- File trong `src/routes` phai theo convention file-based routing cua TanStack Router.
- Khong doi ten tuy y neu anh huong URL/path.

### 3.4 Dat ten symbol trong code

- Component: `PascalCase` (ten function/export).
- Hook/function/variable: `camelCase`.
- Constant toan cuc: `UPPER_SNAKE_CASE`.
- Type/Interface: `PascalCase`.

## 4. Quy tac import

- Uu tien alias `#/...` theo `tsconfig`.
- Thu tu import:
  1. third-party
  2. alias noi bo (`#/...`)
  3. relative (`./`, `../`)
- Type import tach rieng: `import type { ... }`.

## 5. Quy tac code

- TypeScript strict, khong `any` neu co the tranh.
- Component nho, don muc dich; tach phan config ra file rieng neu can.
- Khong hardcode lap lai; uu tien map tu config.
- Khong de dead code, commented-out code.
- Chi comment khi can giai thich logic khong hien nhien.

## 6. Quy tac UI

- Tai su dung component trong `src/components/ui` truoc khi tao moi.
- State loading/error/empty phai duoc xu ly ro rang.
- Form phai co validate va message loi ro nghia.
- Layout phai dung tot tren mobile va desktop.

## 7. Git workflow

## 7.1 Branching

- `main`: nhanh on dinh de deploy.
- Feature branch tu `main`:
  - `feature/<ticket-or-scope>`
  - `fix/<ticket-or-scope>`
  - `chore/<scope>`

Vi du:

- `feature/auth-login`
- `fix/users-filter`

## 7.2 Commit convention

Format:

```text
<type>(<scope>): <subject>
```

Type de dung:

- `feat`: them tinh nang
- `fix`: sua bug
- `refactor`: doi cau truc, khong doi behavior
- `test`: them/sua test
- `docs`: cap nhat tai lieu
- `chore`: viec he thong/tooling

Vi du:

- `feat(auth): add otp verification form`
- `fix(users): correct role filter condition`
- `docs(workflow): add engineering rules`

## 7.3 Pull request

Moi PR can:

- Mo ta muc tieu va pham vi.
- Link ticket/task lien quan.
- Danh sach file/chuc nang anh huong.
- Anh/chup man hinh neu co thay doi UI.
- Checklist da run local:
  - `pnpm lint`
  - `pnpm test`
  - `pnpm build`

Rule review:

- It nhat 1 approve truoc merge.
- Khong self-merge khi chua du review (tru urgent hotfix da thong nhat).

## 8. Definition of Done (DoD)

Task duoc xem la xong khi:

- Code dung naming rules.
- Khong loi lint trong pham vi file da sua.
- Test lien quan pass.
- Build pass.
- UX co state loading/error/empty neu can.
- PR co mo ta day du va da duoc review.

## 9. Xu ly hotfix production

- Tao branch `hotfix/<scope>` tu `main`.
- Sua bug toi thieu can thiet, tranh refactor lon.
- Bat buoc run `pnpm build` truoc merge.
- Sau merge, cap nhat issue/postmortem ngan gon (nguyen nhan + cach phong ngua).

## 10. Quy trinh lam viec hang ngay (recommended)

1. Pull `main` moi nhat.
2. Tao branch theo convention.
3. Code theo rules.
4. Tu test local: `pnpm lint && pnpm test && pnpm build`.
5. Mo PR voi mo ta ro rang.
6. Address comments, merge khi du dieu kien.

