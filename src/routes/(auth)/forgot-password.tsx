import { createFileRoute } from '@tanstack/react-router'
import { MailCheckIcon } from 'lucide-react'

import { ForgotPasswordForm } from '#/features/auth'

export const Route = createFileRoute('/(auth)/forgot-password')({
  component: ForgotPasswordPage,
})

function ForgotPasswordPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-[linear-gradient(180deg,#f8fafc_0%,#eef6ff_48%,#fff7ed_100%)] px-4 py-8 lg:py-0">
      <div className="grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="hidden flex-col justify-center pr-12 lg:col-span-7 lg:flex">
          <div className="relative">
            <div className="absolute -left-20 -top-16 size-64 rounded-full bg-sky-200/60 blur-3xl" />
            <div className="absolute right-0 top-40 size-56 rounded-full bg-amber-200/50 blur-3xl" />

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-sm font-semibold text-blue-700 backdrop-blur">
              <MailCheckIcon className="size-4" />
              Khôi phục truy cập nhanh chóng
            </div>

            <h1 className="mb-6 text-[3.4rem] leading-[1.05] font-extrabold tracking-tight text-slate-900">
              Xác minh email để <span className="text-blue-700">đặt lại mật khẩu</span> an toàn.
            </h1>
            <p className="mb-10 max-w-xl text-xl leading-relaxed text-slate-600">
              Chúng tôi sẽ gửi mã OTP 6 số đến email của bạn để xác nhận danh tính trước khi đổi mật khẩu.
            </p>
          </div>
        </div>

        <div className="w-full lg:col-span-5">
          <ForgotPasswordForm />
        </div>
      </div>
    </main>
  )
}
