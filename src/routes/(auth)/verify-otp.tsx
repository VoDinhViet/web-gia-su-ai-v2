import { createFileRoute, redirect } from '@tanstack/react-router'
import { ShieldCheckIcon } from 'lucide-react'

import { OtpVerificationForm } from '#/features/auth'

type OtpFlow = 'register' | 'reset-password'

type OtpSearch = {
  flow: OtpFlow
  email: string
}

function isOtpFlow(value: unknown): value is OtpFlow {
  return value === 'register' || value === 'reset-password'
}

export const Route = createFileRoute('/(auth)/verify-otp')({
  validateSearch: (search): OtpSearch => {
    const flow = isOtpFlow(search.flow) ? search.flow : 'register'
    const email = typeof search.email === 'string' ? search.email.trim() : ''

    return { flow, email }
  },
  beforeLoad: ({ search }) => {
    if (!search.email) {
      throw redirect({ to: search.flow === 'register' ? '/register' : '/forgot-password' })
    }
  },
  component: VerifyOtpPage,
})

function VerifyOtpPage() {
  const { flow, email } = Route.useSearch()

  return (
    <main className="flex flex-1 items-center justify-center bg-[linear-gradient(180deg,#f8fafc_0%,#eef6ff_48%,#fff7ed_100%)] px-4 py-8 lg:py-0">
      <div className="grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="hidden flex-col justify-center pr-12 lg:col-span-7 lg:flex">
          <div className="relative">
            <div className="absolute -left-20 -top-16 size-64 rounded-full bg-sky-200/60 blur-3xl" />
            <div className="absolute right-0 top-40 size-56 rounded-full bg-amber-200/50 blur-3xl" />

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-sm font-semibold text-blue-700 backdrop-blur">
              <ShieldCheckIcon className="size-4" />
              Xác thực bảo mật 2 lớp
            </div>

            <h1 className="mb-6 text-[3.4rem] leading-[1.05] font-extrabold tracking-tight text-slate-900">
              Nhập mã OTP 6 số để <span className="text-blue-700">xác nhận danh tính</span>.
            </h1>
            <p className="mb-10 max-w-xl text-xl leading-relaxed text-slate-600">
              {flow === 'register'
                ? 'Hoàn tất đăng ký tài khoản bằng mã xác thực đã gửi qua email.'
                : 'Xác minh yêu cầu đặt lại mật khẩu trước khi tiếp tục đổi mật khẩu mới.'}
            </p>
          </div>
        </div>

        <div className="w-full lg:col-span-5">
          <OtpVerificationForm email={email} flow={flow} />
        </div>
      </div>
    </main>
  )
}
