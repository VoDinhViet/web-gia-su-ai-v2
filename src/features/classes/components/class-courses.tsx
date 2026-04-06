import { IconArrowRight } from '@tabler/icons-react'
import { MdOutlineAssignmentInd, MdOutlineSchedule } from 'react-icons/md'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardAction,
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
        <h2 className="text-3xl font-bold tracking-tight text-[#1E293B]">
          Chương trình học
        </h2>
        <Button
          variant="link"
          className="h-auto p-0 font-semibold text-[#0047AB]"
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
    <Card className="relative ring-0 shadow-sm">
      <div
        className={`absolute top-0 left-0 h-1.5 w-24 ${
          isRequired ? 'bg-[#0047AB]' : 'bg-amber-500'
        }`}
      />
      <CardHeader>
        <CardTitle className="text-xl font-bold tracking-tight text-[#1E293B]">
          {course.title}
        </CardTitle>
        <CardAction>
          <Badge
            className={`rounded px-2 py-0.5 text-[10px] font-bold shadow-none ${
              isRequired
                ? 'bg-[#F8FAFC] text-[#64748B] hover:bg-[#F1F5F9]'
                : 'bg-[#FEF3C7] text-[#D97706] hover:bg-[#FEF3C7]/80'
            }`}
          >
            {course.type}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="mb-8 space-y-4">
          <div className="flex items-center gap-3 text-[#64748B]">
            <div className="rounded-lg bg-slate-100 p-1.5">
              <MdOutlineAssignmentInd className="size-4" />
            </div>
            <span className="text-sm font-medium">{course.teacher}</span>
          </div>
          <div className="flex items-center gap-3 text-[#64748B]">
            <div className="rounded-lg bg-slate-100 p-1.5">
              <MdOutlineSchedule className="size-4" />
            </div>
            <span className="text-sm font-medium">
              {course.credits} Tín chỉ
            </span>
          </div>
        </div>

        {/* Overlapping Avatars Placeholder */}
        <div className="flex -space-x-3">
          <div className="size-10 rounded-2xl border-2 border-background bg-[#E2E8F0]" />
          <div className="size-10 rounded-2xl border-2 border-background bg-[#CBD5E1]" />
          <div className="flex size-10 items-center justify-center rounded-2xl border-2 border-background bg-[#94A3B8] text-[12px] font-bold text-white">
            +{course.studentCount - 2}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
