import * as React from 'react'
import { useSuspenseQuery } from '@tanstack/react-query'
import { UserPlusIcon, ActivityIcon } from 'lucide-react'

import { PageHeader } from '#/components/shared/PageHeader'
import { Button } from '#/components/ui/button'
import { Card, CardContent, CardHeader } from '#/components/ui/card'
import { usersQueryOptions } from '#/features/users/server-fns/users-query-options'
import { UserFilters } from './UserFilters'
import { UserTable } from './UserTable'
import { UserStatsCards } from './UserStatsCards'
import { userTableColumns } from './UserTableColumns'
import type { UserRole, UserStatus } from '#/features/users/types/user.types'

export function UsersPage() {
  const { data: usersResponse } = useSuspenseQuery(usersQueryOptions())
  const users = usersResponse.data

  const [search, setSearch] = React.useState('')
  const [roleFilter, setRoleFilter] = React.useState<'all' | UserRole>('all')
  const [statusFilter, setStatusFilter] = React.useState<'all' | UserStatus>(
    'all',
  )

  const filteredData = React.useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return users.filter((user) => {
      const matchesSearch =
        !normalizedSearch ||
        user.fullName.toLowerCase().includes(normalizedSearch) ||
        user.email.toLowerCase().includes(normalizedSearch) ||
        user.id.toLowerCase().includes(normalizedSearch)

      const matchesRole = roleFilter === 'all' || user.role === roleFilter
      const matchesStatus =
        statusFilter === 'all' || user.status === statusFilter

      return matchesSearch && matchesRole && matchesStatus
    })
  }, [search, roleFilter, statusFilter])

  return (
    <div className="space-y-8 p-8 font-sans antialiased text-[#2b3437]">
      <PageHeader
        title="Quản lý Người dùng"
        description="Kiểm soát truy cập và phân quyền thành viên hệ thống."
      >
        <Button size={'lg'}>
          <UserPlusIcon className="mr-2 h-4 w-4" />
          Thêm người dùng mới
        </Button>
      </PageHeader>

      <Card className="overflow-hidden  shadow-xl shadow-slate-200/50">
        <CardHeader className=" p-4">
          <UserFilters
            search={search}
            onSearchChange={setSearch}
            roleFilter={roleFilter}
            onRoleFilterChange={setRoleFilter}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
          />
        </CardHeader>
        <CardContent className="p-0">
          <UserTable data={filteredData} columns={userTableColumns} />
        </CardContent>
      </Card>

      <UserStatsCards />

      <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
        <ActivityIcon className="size-4" />
        Dữ liệu hiện tại là mock data theo shape phân trang của hệ thống.
      </p>
    </div>
  )
}
