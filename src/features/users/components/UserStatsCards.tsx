import { UsersIcon } from 'lucide-react'

export function UserStatsCards() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      <div className="group relative max-w-md overflow-hidden rounded-4xl bg-[#005bc0] p-8 text-white shadow-xl shadow-blue-500/20 md:col-span-1">
        <div className="relative z-10">
          <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">
            Báo cáo hệ thống
          </p>
          <h4 className="text-4xl font-extrabold tracking-tight">98.5%</h4>
          <p className="mt-1 text-sm opacity-90 font-medium">
            Tỉ lệ người dùng hoạt động trong 30 ngày qua.
          </p>
        </div>
        <UsersIcon className="absolute -bottom-8 -right-8 size-40 opacity-10 transition-transform group-hover:scale-110" />
      </div>
    </div>
  )
}
