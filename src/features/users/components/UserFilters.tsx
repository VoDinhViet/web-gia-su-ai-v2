import { MdOutlineTimeline, MdOutlineSearch } from 'react-icons/md'
import { Button } from '#/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'

import type { UserRole, UserStatus } from '#/features/users/types/user.types'
import { Input } from '#/components/ui/input'

interface UserFiltersProps {
  search: string
  onSearchChange: (value: string) => void
  roleFilter: 'all' | UserRole
  onRoleFilterChange: (value: 'all' | UserRole) => void
  statusFilter: 'all' | UserStatus
  onStatusFilterChange: (value: 'all' | UserStatus) => void
}

export function UserFilters({
  search,
  onSearchChange,
  roleFilter,
  onRoleFilterChange,
  statusFilter,
  onStatusFilterChange,
}: UserFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative flex-1 min-w-[240px]">
        <MdOutlineSearch className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          className="pl-10"
          placeholder="Tìm theo tên hoặc email..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <Select
        value={roleFilter}
        onValueChange={(v) => onRoleFilterChange(v as any)}
      >
        <SelectTrigger className="w-[160px]">
          <SelectValue placeholder="Vai trò" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Tất cả vai trò</SelectItem>
          <SelectItem value="admin">Quản trị viên</SelectItem>
          <SelectItem value="teacher">Giáo viên</SelectItem>
          <SelectItem value="student">Học sinh</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={statusFilter}
        onValueChange={(v) => onStatusFilterChange(v as any)}
      >
        <SelectTrigger className="w-[160px]">
          <SelectValue placeholder="Trạng thái" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Tất cả trạng thái</SelectItem>
          <SelectItem value="active">Đang hoạt động</SelectItem>
          <SelectItem value="suspended">Bị tạm khóa</SelectItem>
        </SelectContent>
      </Select>

      <Button
        variant="outline"
        size="icon"
        className="h-10 w-10 rounded-lg border-border text-muted-foreground hover:bg-muted/50 hover:text-foreground"
      >
        <MdOutlineTimeline className="size-4" />
      </Button>
    </div>
  )
}
