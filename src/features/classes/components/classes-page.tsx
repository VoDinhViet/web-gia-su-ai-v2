import { useState } from 'react'

import { PageHeader } from '#/components/shared/PageHeader'
import { teachingClassesMock } from '#/features/classes/utils/classes.mock'
import type { TeachingClass } from '#/features/classes/types/class.types'
import { ClassCard } from './class-card'
import {
  ClassesFilter,
  type ClassesFilters,
} from './classes-filter'
import { CreateClassDialog } from './create-class-dialog'
import { SummaryCards } from './summary-card'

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
    <div className="relative min-h-screen space-y-10 p-6 md:p-10">
      <PageHeader
        title="Quản lý lớp học"
        description="Theo dõi danh sách lớp học đang phụ trách, sĩ số và lịch dạy chi tiết."
      >
        <CreateClassDialog />
      </PageHeader>

      <SummaryCards
        totalClasses={teachingClassesMock.length}
        totalStudents={totalCapacity.toString()}
        todayClasses={2}
      />

      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-foreground">
            Danh sách lớp học
          </h2>
          <p className="mt-1 text-sm font-medium text-muted-foreground">
            Quản lý và theo dõi thông tin chi tiết các lớp phụ trách.
          </p>
        </div>

        <ClassesFilter filters={filters} onFiltersChange={setFilters} />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredClasses.length > 0 ? (
            filteredClasses.map((item) => (
              <ClassCard key={item.id} item={item} />
            ))
          ) : (
            <div className="col-span-full py-16 text-center">
              <p className="text-sm font-medium text-muted-foreground">
                Không tìm thấy lớp học phù hợp.
              </p>
            </div>
          )}
        </div>
      </div>

    </div>
  )
}
