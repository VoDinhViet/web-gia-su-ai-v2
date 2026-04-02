import { createFileRoute } from '@tanstack/react-router'
import { LightbulbIcon } from 'lucide-react'
import { LoginForm } from '#/features/auth'

export const Route = createFileRoute('/(auth)/login')({
  component: LoginPage,
})

function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-8 lg:py-0">
      <div className="grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Branding & Atmosphere (Left Column) */}
        <div className="hidden flex-col justify-center pr-12 lg:col-span-7 lg:flex">
          <div className="relative">
            {/* Blurred decorative backgrounds */}
            <div className="absolute -left-20 -top-20 size-64 rounded-full bg-blue-200 opacity-40 blur-3xl" />
            <div className="absolute -right-10 top-40 size-48 rounded-full bg-orange-200 opacity-30 blur-3xl" />

            <h1 className="mb-6 text-[3.75rem] font-extrabold leading-[1.1] tracking-tight text-slate-900">
              Khám phá <span className="text-blue-700">tiềm năng</span> học tập
              cùng AI.
            </h1>
            <p className="mb-12 max-w-lg text-xl leading-relaxed text-slate-600">
              Trải nghiệm môi trường học tập cá nhân hóa, tự động điều chỉnh
              theo tiến độ và mục tiêu học tập của riêng bạn.
            </p>

            {/* Learning Pulse Indicator */}
            <div className="inline-flex items-center gap-3 rounded-full bg-slate-200/60 px-4 py-2">
              <LightbulbIcon className="size-5 fill-amber-700 text-amber-700" />
              <span className="relative text-sm font-medium text-slate-800">
                AI đã sẵn sàng hỗ trợ phiên học tiếp theo của bạn
                <span className="absolute -right-3 -top-1 size-2 rounded-full bg-amber-800 shadow-[0_0_8px_#ffdbc8]" />
              </span>
            </div>
          </div>
        </div>

        {/* Login Form (Right Column) */}
        <div className="w-full lg:col-span-5">
          <LoginForm />
        </div>
      </div>
    </main>
  )
}
