import { IconArrowRight } from '@tabler/icons-react'
import { MdOutlineAssignmentInd, MdOutlineSchedule } from 'react-icons/md'
import { cn } from '#/lib/utils'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'

interface Course {
  id: string
  title: string
  teacher: string
  credits: number
  type: 'BẮT BUỘC' | 'TỰ CHỌN'
  studentCount: number
}

interface ClassCoursesProps {
  courses: Course[]
}

export function ClassCourses({ courses }: ClassCoursesProps) {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black tracking-tight text-foreground">
          Chương trình học
        </h2>
        <Button
          variant="link"
          className="h-auto p-0 font-semibold text-primary"
        >
          Quản lý học phần <IconArrowRight className="ml-1 size-4" />
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        {courses.map((course) => (
          <ClassCourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  )
}

function ClassCourseCard({ course }: { course: Course }) {
  const isRequired = course.type === 'BẮT BUỘC'

  return (
    <Card className="group transition-shadow hover:shadow-md">
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg font-bold leading-none tracking-tight">
            {course.title}
          </CardTitle>
          <div
            className={cn(
              'flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider',
              isRequired
                ? 'bg-primary/10 text-primary'
                : 'bg-amber-100/80 text-amber-700',
            )}
          >
            <div
              className={cn(
                'size-1.5 rounded-full',
                isRequired ? 'bg-primary' : 'bg-amber-500',
              )}
            />
            {course.type}
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MdOutlineAssignmentInd className="size-4 shrink-0" />
          <span className="truncate">{course.teacher}</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MdOutlineSchedule className="size-4 shrink-0" />
            <span>{course.credits} Tín chỉ</span>
          </div>
          <div className="flex -space-x-1.5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="size-7 rounded-full border-2 border-background bg-muted"
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
