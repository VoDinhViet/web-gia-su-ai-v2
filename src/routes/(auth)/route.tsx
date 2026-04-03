import { createFileRoute, Link, Outlet, redirect } from '@tanstack/react-router'

import { getAuthSession } from '#/features/auth'

export const Route = createFileRoute('/(auth)')({
  beforeLoad: async () => {
    const session = await getAuthSession()

    if (session.isAuthenticated) {
      throw redirect({ to: '/users' })
    }
  },
  component: AuthLayout,
})

function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Outlet />
      <footer className="shrink-0 bg-slate-50">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-8 py-6 md:flex-row">
          <div className="text-sm text-slate-500">
            © 2026 Gia Sư AI. Học tập lấy người học làm trung tâm.
          </div>
          <div className="flex gap-8">
            <Link
              to="/"
              className="text-sm text-slate-500 transition-colors hover:text-blue-700"
            >
              Chính sách bảo mật
            </Link>
            <Link
              to="/"
              className="text-sm text-slate-500 transition-colors hover:text-blue-700"
            >
              Điều khoản dịch vụ
            </Link>
            <Link
              to="/"
              className="text-sm text-slate-500 transition-colors hover:text-blue-700"
            >
              Liên hệ hỗ trợ
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
