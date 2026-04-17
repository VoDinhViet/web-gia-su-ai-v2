import { MdOutlineGroups } from 'react-icons/md'

export function UserStatsCards() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      <div className="group relative max-w-md overflow-hidden rounded-2xl bg-[#005bc0] p-8 text-white md:col-span-1">
        <div className="relative z-10">
          <p className="text-[10px] font-bold uppercase tracking-[2px] opacity-80 mb-2">
            Báo cáo hệ thống
          </p>
          <h4 className="text-5xl font-extrabold tracking-tight">98.5%</h4>
          <p className="mt-2 text-sm opacity-90 font-medium">
            Tỉ lệ người dùng hoạt động trong 30 ngày qua.
          </p>
        </div>
        <MdOutlineGroups className="absolute -bottom-12 -right-12 size-64 opacity-15 transition-transform group-hover:scale-105" />
      </div>
    </div>
  )
}
