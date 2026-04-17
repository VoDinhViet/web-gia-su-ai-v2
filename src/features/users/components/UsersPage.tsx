import * as React from 'react'
import { useSuspenseQuery } from '@tanstack/react-query'
import { MdOutlineGroupAdd, MdOutlineTimeline } from 'react-icons/md'

import { PageHeader } from '#/components/shared/PageHeader'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '#/components/ui/breadcrumb'
import { Link } from '@tanstack/react-router'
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
    <div className='space-y-6'>
      <PageHeader title="Quản lý Người dùng">
        <Breadcrumb className="hidden md:block">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">Trang chủ</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Người dùng</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </PageHeader>

      <Card >
        <CardHeader>
          <CardTitle className='font-bold capitalize'>Danh sách thành viên</CardTitle>
          <CardDescription>
            Quản lý và theo dõi danh sách toàn bộ người dùng trong hệ thống.
          </CardDescription>
          <CardAction>
            <Button size={'lg'}>
              <MdOutlineGroupAdd className="mr-2 h-4 w-4" />
              Thêm người dùng
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <UserFilters
              search={search}
              onSearchChange={setSearch}
              roleFilter={roleFilter}
              onRoleFilterChange={setRoleFilter}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
            />
          </div>
          <UserTable data={filteredData} columns={userTableColumns} />
        </CardContent>
      </Card>

      <UserStatsCards />

      <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
        <MdOutlineTimeline className="size-4" />
        Dữ liệu hiện tại là mock data theo shape phân trang của hệ thống.
      </p>
    </div>
  )
}
