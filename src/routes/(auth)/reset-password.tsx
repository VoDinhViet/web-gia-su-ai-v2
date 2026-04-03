import { createFileRoute, redirect } from '@tanstack/react-router'
import { LockKeyholeIcon } from 'lucide-react'

import { ResetPasswordForm } from '#/features/auth'

type ResetPasswordSearch = {
  email: string
  reset_token?: string
}

export const Route = createFileRoute('/(auth)/reset-password')({
  validateSearch: (search): ResetPasswordSearch => {
    const email = typeof search.email === 'string' ? search.email.trim() : ''
    const reset_token = typeof search.reset_token === 'string' ? search.reset_token.trim() : undefined

    return { email, reset_token }
  },
  beforeLoad: ({ search }) => {
    if (!search.email) {
      throw redirect({ to: '/forgot-password' })
    }
  },
  component: ResetPasswordPage,
})

function ResetPasswordPage() {
  const { email, reset_token } = Route.useSearch()

  return (
    <main className="flex flex-1 items-center justify-center bg-[linear-gradient(180deg,#f8fafc_0%,#eef6ff_48%,#fff7ed_100%)] px-4 py-8 lg:py-0">
      <div className="grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="hidden flex-col justify-center pr-12 lg:col-span-7 lg:flex">
          <div className="relative">
            <div className="absolute -left-20 -top-16 size-64 rounded-full bg-sky-200/60 blur-3xl" />
            <div className="absolute right-0 top-40 size-56 rounded-full bg-amber-200/50 blur-3xl" />

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-sm font-semibold text-blue-700 backdrop-blur">
              <LockKeyholeIcon className="size-4" />
              Bảo mật tài khoản
            </div>

            <h1 className="mb-6 text-[3.4rem] leading-[1.05] font-extrabold tracking-tight text-slate-900">
              Tạo mật khẩu mới để <span className="text-blue-700">hoàn tất khôi phục</span>.
            </h1>
            <p className="mb-10 max-w-xl text-xl leading-relaxed text-slate-600">
              Mật khẩu mới sẽ được áp dụng ngay sau khi xác nhận thành công.
            </p>
          </div>
        </div>

        <div className="w-full lg:col-span-5">
          <ResetPasswordForm email={email} reset_token={reset_token} />
        </div>
      </div>
    </main>
  )
}
