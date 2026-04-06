import { createColumnHelper } from '@tanstack/react-table'
import { MoreVerticalIcon, Edit2Icon, LockIcon } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { Avatar, AvatarFallback } from '#/components/ui/avatar'

import type { User, UserRole, UserStatus } from '#/features/users/types/user.types'

const roleLabel: Record<UserRole, string> = {
  student: 'Học sinh',
  teacher: 'Giáo viên',
  parent: 'Phụ huynh',
  admin: 'Quản trị',
}

const statusLabel: Record<UserStatus, string> = {
  active: 'Đang hoạt động',
  pending: 'Chờ duyệt',
  suspended: 'Tạm khóa',
}

const statusClassName: Record<UserStatus, string> = {
  active: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  pending: 'bg-amber-50 text-amber-700 border-amber-100',
  suspended: 'bg-rose-50 text-rose-700 border-rose-100',
}

const badgeColor: Record<UserRole, string> = {
  admin: 'bg-violet-100 text-violet-700',
  teacher: 'bg-blue-100 text-blue-700',
  student: 'bg-orange-100 text-orange-700',
  parent: 'bg-slate-100 text-slate-700',
}

const columnHelper = createColumnHelper<User>()

export const userTableColumns = [
  columnHelper.accessor('fullName', {
    header: 'Họ và tên',
    cell: (info) => (
      <div className="flex items-center gap-3">
        <Avatar className="size-10 ring-2 ring-white shadow-sm transition-transform group-hover:scale-105">
          <AvatarFallback className="bg-slate-100 font-bold text-primary">
            {info.getValue().charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-bold ">{info.getValue()}</p>
          <p className="text-[10px] uppercase tracking-wide text-[#586064]">
            ID: {info.row.original.id}
          </p>
        </div>
      </div>
    ),
  }),
  columnHelper.accessor('email', {
    header: 'Email',
    cell: (info) => (
      <span className="text-sm font-medium text-[#586064]">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor('role', {
    header: 'Vai trò',
    cell: (info) => (
      <span
        className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${badgeColor[info.getValue()]}`}
      >
        {roleLabel[info.getValue()]}
      </span>
    ),
  }),
  columnHelper.accessor('joinedAt', {
    header: 'Ngày tham gia',
    cell: (info) => (
      <div className="text-center text-sm text-[#586064]">
        {info.getValue()}
      </div>
    ),
  }),
  columnHelper.accessor('status', {
    header: 'Trạng thái',
    cell: (info) => {
      const status = info.getValue()
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${statusClassName[status]}`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${status === 'active' ? 'bg-emerald-500' : 'bg-rose-500'}`}
          />
          {statusLabel[status]}
        </span>
      )
    },
  }),
  columnHelper.display({
    id: 'actions',
    header: () => <div className="text-right">Tác vụ</div>,
    cell: () => (
      <div className="flex justify-end space-x-1">
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 text-[#586064] hover:bg-blue-50 hover:text-[#005bc0]"
        >
          <Edit2Icon className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 text-[#586064] hover:bg-rose-50 hover:text-rose-600"
        >
          <LockIcon className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 text-[#586064] hover:bg-slate-100"
        >
          <MoreVerticalIcon className="size-4" />
        </Button>
      </div>
    ),
  }),
]
