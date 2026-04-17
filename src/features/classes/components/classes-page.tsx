import { useState } from 'react'

import { Link } from '@tanstack/react-router'

import { PageHeader } from '#/components/shared/PageHeader'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '#/components/ui/breadcrumb'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import type { TeachingClass } from '#/features/classes/types/class.types'
import { teachingClassesMock } from '#/features/classes/utils/classes.mock'

import { ClassCard } from './class-card'
import { ClassesFilter, type ClassesFilters } from './classes-filter'
import { ClassesStatsCards } from './classes-stats-cards'
import { ClassesEmptyState } from './classes-empty-state'
import { CreateClassDialog } from './create-class-dialog'

const DEFAULT_FILTERS: ClassesFilters = {
  search: '',
  status: 'all',
  level: 'all',
  subject: 'all',
}

const calcTotalCapacity = (classes: TeachingClass[]) =>
  classes.reduce((sum, cls) => sum + cls.capacity, 0)

const filterClasses = (
  classes: TeachingClass[],
  filters: ClassesFilters,
): TeachingClass[] => {
  return classes.filter((cls) => {
    if (
      filters.search &&
      !cls.name.toLowerCase().includes(filters.search.toLowerCase())
    ) {
      return false
    }
    if (filters.status !== 'all' && cls.status !== filters.status) return false
    if (filters.level !== 'all' && cls.level !== filters.level) return false
    if (filters.subject !== 'all' && cls.subject !== filters.subject)
      return false
    return true
  })
}

export default function ClassesPage() {
  const [filters, setFilters] = useState<ClassesFilters>(DEFAULT_FILTERS)

  const totalCapacity = calcTotalCapacity(teachingClassesMock)
  const filteredClasses = filterClasses(teachingClassesMock, filters)

  return (
    <div className="space-y-6">
      <PageHeader title="Quản lý lớp học">
        <Breadcrumb className="hidden md:block">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">Trang chủ</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Lớp học</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </PageHeader>

      <ClassesStatsCards
        totalClasses={teachingClassesMock.length}
        totalStudents={totalCapacity.toString()}
        todayClasses={2}
      />

      <Card>
        <CardHeader>
          <CardTitle className="font-bold capitalize">
            Danh sách lớp học
          </CardTitle>
          <CardDescription>
            Quản lý và theo dõi thông tin chi tiết các lớp phụ trách.
          </CardDescription>
          <CardAction>
            <CreateClassDialog />
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <ClassesFilter filters={filters} onFiltersChange={setFilters} />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredClasses.length > 0 ? (
              filteredClasses.map((item) => (
                <ClassCard key={item.id} item={item} />
              ))
            ) : (
              <ClassesEmptyState />
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
