import { IconArrowRight, IconSearch } from '@tabler/icons-react'
import { MdOutlineFilterList, MdOutlinePersonAdd } from 'react-icons/md'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { Input } from '#/components/ui/input'
import { Progress } from '#/components/ui/progress'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '#/components/ui/table'

interface Student {
  name: string
  email: string
  id: string
  attendance: number
  grade: 'XUẤT SẮC' | 'KHÁ' | 'TRUNG BÌNH'
}

interface ClassStudentsProps {
  students: Student[]
  totalStudents: number
  className?: string
}

export function ClassStudents({
  students,
  totalStudents,
  className,
}: ClassStudentsProps) {
  return (
    <section className={className}>
      <Card className="ring-0 shadow-sm overflow-hidden">
        <CardHeader>
          <CardTitle className="text-3xl font-bold tracking-tight text-[#1E293B]">
            Danh sách học sinh
          </CardTitle>
          <CardDescription>
            24 Học sinh đang theo học lớp Lý Thuyết Nâng Cao A
          </CardDescription>
          <CardAction>
            <div className="flex gap-3">
              <div className="relative md:w-80">
                <IconSearch className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#94A3B8]" />
                <Input
                  className="h-11 pl-10 border-none bg-[#F1F5F9] rounded-2xl text-sm font-medium focus-visible:ring-0"
                  placeholder="Lọc theo tên hoặc mã số..."
                />
              </div>
              <Button
                variant="secondary"
                size="icon"
                className="size-11 rounded-2xl bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] shrink-0"
              >
                <MdOutlineFilterList className="size-5" />
              </Button>
              <Button className="h-11 rounded-2xl px-5 font-semibold bg-[#0047AB] hover:bg-[#003580] shadow-sm flex items-center gap-2 whitespace-nowrap">
                <MdOutlinePersonAdd className="size-5" />
                Thêm học sinh
              </Button>
            </div>
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-none hover:bg-transparent">
                  <TableHead className="h-12 bg-[#F1F5F9] px-6 text-[11px] font-bold tracking-wider text-[#64748B]">
                    HỌC SINH
                  </TableHead>
                  <TableHead className="h-12 bg-[#F1F5F9] text-[11px] font-bold tracking-wider text-[#64748B]">
                    MÃ HỌC SINH
                  </TableHead>
                  <TableHead className="h-12 bg-[#F1F5F9] text-[11px] font-bold tracking-wider text-[#64748B]">
                    CHUYÊN CẦN
                  </TableHead>
                  <TableHead className="h-12 bg-[#F1F5F9] text-[11px] font-bold tracking-wider text-[#64748B]">
                    HỌC LỰC
                  </TableHead>
                  <TableHead className="h-12 bg-[#F1F5F9] text-center text-[11px] font-bold tracking-wider text-[#64748B]">
                    THAO TÁC
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student, idx) => (
                  <TableRow
                    key={idx}
                    className="group border-none transition-all hover:bg-slate-50/50"
                  >
                    <TableCell className="py-6 px-6">
                      <div className="flex items-center gap-4">
                        <div className="flex size-12 items-center justify-center rounded-2xl bg-[#1E293B] shadow-lg">
                          <div className="flex size-8 items-center justify-center rounded-lg bg-[#334155] text-[10px] font-bold text-white">
                            {student.name[0]}
                          </div>
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-sm font-bold text-[#1E293B]">
                            {student.name}
                          </p>
                          <p className="text-xs text-[#94A3B8]">
                            {student.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-6 pr-6 align-middle">
                      <span className="font-mono text-sm font-medium text-[#64748B]">
                        {student.id}
                      </span>
                    </TableCell>
                    <TableCell className="py-6 pr-6 align-middle">
                      <div className="flex items-center gap-3">
                        <Progress
                          value={student.attendance}
                          className={`h-2.5 w-24 ${student.attendance > 90 ? 'bg-slate-100' : 'bg-orange-50'}`}
                          indicatorClassName={
                            student.attendance > 90
                              ? 'bg-[#0047AB]'
                              : 'bg-[#7C2D12]'
                          }
                        />
                        <span className="text-sm font-bold text-[#1E293B]">
                          {student.attendance}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="py-6 pr-6 align-middle">
                      <Badge
                        variant="secondary"
                        className={`rounded-xl border-none px-4 py-1.5 text-[10px] font-bold ${
                          student.grade === 'XUẤT SẮC'
                            ? 'bg-[#0047AB] text-white'
                            : 'bg-[#E0F2FE] text-[#0369A1]'
                        }`}
                      >
                        {student.grade}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-6 text-center align-middle">
                      <Button
                        variant="link"
                        className="h-auto p-0 text-sm font-bold text-[#0047AB] hover:no-underline"
                      >
                        Xem hồ sơ
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
