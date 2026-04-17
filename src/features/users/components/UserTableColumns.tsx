import { createColumnHelper } from '@tanstack/react-table'
import { MdOutlineMoreVert, MdOutlineEdit, MdOutlineLock } from 'react-icons/md'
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
  active: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  pending: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  suspended: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
}

const badgeColor: Record<UserRole, string> = {
  admin: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
  teacher: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  student: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
  parent: 'bg-slate-500/10 text-slate-600 dark:text-slate-400',
}

const columnHelper = createColumnHelper<User>()

export const userTableColumns = [
  columnHelper.accessor('fullName', {
    header: 'Họ và tên',
    cell: (info) => (
      <div className="flex items-center gap-3">
        <Avatar className="size-10 ring-2 ring-background transition-transform group-hover:scale-105">
          <AvatarFallback className="bg-muted font-bold text-primary">
            {info.getValue().charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-bold ">{info.getValue()}</p>
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
            ID: {info.row.original.id}
          </p>
        </div>
      </div>
    ),
  }),
  columnHelper.accessor('email', {
    header: 'Email',
    cell: (info) => (
      <span className="text-sm font-medium text-muted-foreground">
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
      <div className="text-center text-sm text-muted-foreground">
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
          className="h-9 w-9 text-muted-foreground hover:bg-primary/10 hover:text-primary"
        >
          <MdOutlineEdit className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
        >
          <MdOutlineLock className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 text-muted-foreground hover:bg-muted"
        >
          <MdOutlineMoreVert className="size-4" />
        </Button>
      </div>
    ),
  }),
]
