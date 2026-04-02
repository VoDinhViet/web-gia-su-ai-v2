import { createFileRoute } from '@tanstack/react-router'
import { BadgeCheckIcon, SparklesIcon } from 'lucide-react'

import { RegisterForm } from '#/features/auth'

export const Route = createFileRoute('/(auth)/register')({
  component: RegisterPage,
})

function RegisterPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-[linear-gradient(180deg,#f8fafc_0%,#eef6ff_48%,#fff7ed_100%)] px-4 py-8 lg:py-0">
      <div className="grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="hidden flex-col justify-center pr-12 lg:col-span-7 lg:flex">
          <div className="relative">
            <div className="absolute -left-20 -top-16 size-64 rounded-full bg-sky-200/60 blur-3xl" />
            <div className="absolute right-0 top-40 size-56 rounded-full bg-amber-200/50 blur-3xl" />

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-sm font-semibold text-blue-700 backdrop-blur">
              <SparklesIcon className="size-4" />
              Bắt đầu hành trình học tập cá nhân hóa
            </div>

            <h1 className="mb-6 text-[3.4rem] leading-[1.05] font-extrabold tracking-tight text-slate-900">
              Tạo tài khoản để kết nối đúng{' '}
              <span className="text-blue-700">vai trò học tập</span> của bạn.
            </h1>
            <p className="mb-10 max-w-xl text-xl leading-relaxed text-slate-600">
              Dù bạn là học sinh, gia sư hay phụ huynh, Gia Sư AI sẽ điều chỉnh
              trải nghiệm phù hợp ngay từ bước đầu.
            </p>

            <div className="flex max-w-xl flex-col gap-4 rounded-3xl border border-white/70 bg-white/60 p-6 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.35)] backdrop-blur">
              <div className="flex items-start gap-3">
                <BadgeCheckIcon className="mt-0.5 size-5 text-emerald-600" />
                <p className="text-sm leading-6 text-slate-700">
                  Thiết lập hồ sơ nhanh gọn chỉ với 3 thông tin cơ bản.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <BadgeCheckIcon className="mt-0.5 size-5 text-emerald-600" />
                <p className="text-sm leading-6 text-slate-700">
                  Vai trò được dùng để cá nhân hóa lộ trình và giao diện phù
                  hợp.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:col-span-5">
          <RegisterForm />
        </div>
      </div>
    </main>
  )
}
