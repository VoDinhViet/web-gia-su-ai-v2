import * as React from 'react'
import { useQuery, keepPreviousData } from '@tanstack/react-query'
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
import {
  usersQueryOptions,
} from '#/features/users/server-fns/users-query-options'
import { DEFAULT_PAGINATION_META } from '#/constants/pagination.constants'
import { UserFilters } from './UserFilters'
import { UserTable } from './UserTable'
import { UserStatsCards } from './UserStatsCards'
import { userTableColumns } from './UserTableColumns'
import type { UsersSearch } from '#/features/users/schemas/users-search-schema'

import { useSearch, useNavigate } from '@tanstack/react-router'

export function UsersPage() {
  const navigate = useNavigate({ from: '/users' })
  const searchParams = useSearch({ from: '/(authed)/users' })

  const {
    data: usersWithPaginationData,
    isPending,
    isFetching,
  } = useQuery({
    ...usersQueryOptions(searchParams),
    placeholderData: keepPreviousData,
  })

  const handlePageChange = (page: number) => {
    navigate({ search: (old) => ({ ...old, page }), resetScroll: false })
  }

  const handlePageSizeChange = (size: number) => {
    navigate({
      search: (old) => ({ ...old, size, page: 1 }),
      resetScroll: false,
    })
  }

  const handleFiltersChange = (newFilters: Partial<UsersSearch>) => {
    navigate({
      search: (old) => {
        const next = { ...old, ...newFilters, page: 1 }
        if (!next.search) delete next.search
        if (next.role === 'all') delete next.role
        if (next.status === 'all') delete next.status
        return next
      },
      resetScroll: false,
    })
  }

  const users = usersWithPaginationData?.users ?? []

  return (
    <div className="space-y-6">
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

      <React.Suspense
        fallback={
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 animate-pulse rounded-xl bg-muted" />
            ))}
          </div>
        }
      >
        <UserStatsCards />
      </React.Suspense>

      <Card>
        <CardHeader>
          <CardTitle className="font-bold capitalize">
            Danh sách thành viên
          </CardTitle>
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
              filters={searchParams}
              onFiltersChange={handleFiltersChange}
            />
          </div>
          <UserTable
            data={users}
            columns={userTableColumns}
            meta={usersWithPaginationData?.meta ?? DEFAULT_PAGINATION_META}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
            isPending={isPending || isFetching}
          />
        </CardContent>
      </Card>

      <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
        <MdOutlineTimeline className="size-4" />
        Dữ liệu được cập nhật trực tiếp từ hệ thống.
      </p>
    </div>
  )
}
