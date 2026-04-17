import { useSuspenseQuery } from '@tanstack/react-query'
import { 
  MdOutlineGroups, 
  MdOutlineSchool, 
  MdOutlinePersonOutline, 
  MdOutlineLockOpen, 
  MdOutlineLock,
  MdOutlineTrendingUp
} from 'react-icons/md'
import { userStatsQueryOptions } from '#/features/users/server-fns/users-query-options'
import { 
  Item, 
  ItemContent, 
  ItemHeader, 
  ItemTitle 
} from '#/components/ui/item'
import { Progress } from '#/components/ui/progress'

export function UserStatsCards() {
  const { data: stats } = useSuspenseQuery({
    ...userStatsQueryOptions(),
  })

  const activePercent = Math.round((stats.active_users / stats.total_users) * 100)

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {/* Total Users */}
      <Item className="group relative h-full !flex-col !items-start !flex-nowrap border-none bg-gradient-to-br from-blue-600 to-blue-700 p-6 text-white shadow-lg shadow-blue-500/20">
        <ItemHeader className="!basis-auto mb-3 w-full">
          <ItemTitle className="text-[10px] font-bold uppercase tracking-widest opacity-80">
            Tổng người dùng
          </ItemTitle>
        </ItemHeader>
        <ItemContent className="w-full !flex-col !gap-3">
          <div className="flex items-end gap-3">
            <h4 className="text-4xl font-black leading-none">{stats.total_users}</h4>
            <div className="mb-0.5 flex flex-col text-[10px] font-bold uppercase tracking-wider opacity-90">
              <span className="flex items-center gap-1">
                <MdOutlineLockOpen className="size-3" /> {stats.active_users} Hoạt động
              </span>
              <span className="flex items-center gap-1">
                <MdOutlineLock className="size-3" /> {stats.locked_users} Đang khóa
              </span>
            </div>
          </div>
          <p className="flex items-center gap-1 text-xs opacity-80">
            <MdOutlineTrendingUp className="size-3.5" />
            +{stats.new_registrations} thành viên mới
          </p>
          <MdOutlineGroups className="absolute -bottom-6 -right-6 size-40 opacity-20" />
        </ItemContent>
      </Item>

      {/* Role Distribution */}
      <Item className="group relative h-full !flex-col !items-start !flex-nowrap border-none bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-white shadow-lg shadow-indigo-500/20">
        <ItemHeader className="!basis-auto mb-3 w-full">
          <ItemTitle className="text-[10px] font-bold uppercase tracking-widest opacity-80">
            Phân loại vai trò
          </ItemTitle>
        </ItemHeader>
        <ItemContent className="w-full space-y-4">
          {[
            { label: 'Học sinh', count: stats.total_students, icon: MdOutlineSchool, color: 'bg-white' },
            { label: 'Giáo viên', count: stats.total_teachers, icon: MdOutlinePersonOutline, color: 'bg-amber-400' }
          ].map((role) => (
            <div key={role.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-7 items-center justify-center rounded-lg bg-white/20 backdrop-blur-md">
                    <role.icon className="size-4" />
                  </div>
                  <span>{role.count} {role.label}</span>
                </div>
                <span className="opacity-70">{Math.round((role.count / stats.total_users) * 100)}%</span>
              </div>
              <Progress 
                value={(role.count / stats.total_users) * 100} 
                className="h-1 bg-white/10" 
                indicatorClassName={role.color}
              />
            </div>
          ))}
          <MdOutlineSchool className="absolute -bottom-6 -right-6 size-40 opacity-10" />
        </ItemContent>
      </Item>

      {/* Activity Performance */}
      <Item className="group relative h-full !flex-col !items-start !flex-nowrap border-none bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-white shadow-lg shadow-emerald-500/20">
        <ItemHeader className="!basis-auto mb-3 w-full">
          <ItemTitle className="text-[10px] font-bold uppercase tracking-widest opacity-80">
            Hiệu suất hệ thống
          </ItemTitle>
        </ItemHeader>
        <ItemContent className="w-full">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-14 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md ring-1 ring-white/30 text-xl font-black">
              {activePercent}%
            </div>
            <div className="flex flex-col">
              <h4 className="text-base font-bold tracking-tight leading-tight">
                Tỉ lệ hoạt động
              </h4>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-80">
                Hiệu suất ổn định
              </p>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-2 rounded-lg bg-black/10 p-2.5 backdrop-blur-sm">
             <div className="size-1.5 rounded-full bg-white animate-pulse" />
             <p className="text-[10px] font-bold uppercase tracking-widest">
               {stats.total_active_courses} Khóa học đang diễn ra
             </p>
          </div>
          <MdOutlineGroups className="absolute -bottom-6 -right-6 size-40 opacity-10" />
        </ItemContent>
      </Item>
    </div>
  )
}
