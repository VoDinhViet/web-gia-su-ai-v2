import { IconEdit } from '@tabler/icons-react'

import { Button } from '#/components/ui/button'

import { ClassCourses } from './class-courses'
import { ClassDetailStats } from './class-detail-stats'
import { ClassDetailTitle } from './class-detail-title'
import { ClassStudents } from './class-students'

export default function ClassDetailPage() {
  return (
    <div className="space-y-6">

      {/* Class Overview Header */}
      <ClassDetailTitle
        title="Lý Thuyết Nâng Cao A"
        status="Đang hoạt động"
        level="Khối 12"
        leadTeacher="Elena Rodriguez"
      >
        <Button size="lg">
          <IconEdit className="mr-2 size-4" />
          Chỉnh sửa lớp
        </Button>
      </ClassDetailTitle>

      {/* Stats Overview */}
      <ClassDetailStats
        enrollment={{ current: 24, total: 25 }}
        attendance={94}
        progress={65}
      />

      {/* Courses Section */}
      <ClassCourses courses={courses} />

      {/* Student Roster Section */}
      <ClassStudents students={students} totalStudents={24} />
    </div>
  )
}

const courses = [
  {
    id: '1',
    title: 'Nhập môn Giải tích',
    teacher: 'Dr. Marcus Thorne',
    credits: 3,
    type: 'BẮT BUỘC' as const,
    studentCount: 24,
  },
  {
    id: '2',
    title: 'Thực hành Vật lý ứng dụng',
    teacher: 'Prof. Sarah Jenkins',
    credits: 2,
    type: 'TỰ CHỌN' as const,
    studentCount: 12,
  },
  {
    id: '3',
    title: 'Kinh tế vĩ mô nâng cao',
    teacher: 'James Aris',
    credits: 4,
    type: 'BẮT BUỘC' as const,
    studentCount: 20,
  },
]

const students = [
  {
    name: 'Adrian Thorne',
    email: 'adrian.thorne@academy.edu',
    id: '#ST-2024-089',
    attendance: 98,
    grade: 'XUẤT SẮC' as const,
  },
  {
    name: 'Elena V.',
    email: 'elena.v@academy.edu',
    id: '#ST-2024-112',
    attendance: 92,
    grade: 'XUẤT SẮC' as const,
  },
  {
    name: 'J. Rossi',
    email: 'j.rossi@academy.edu',
    id: '#ST-2024-045',
    attendance: 78,
    grade: 'KHÁ' as const,
  },
]
