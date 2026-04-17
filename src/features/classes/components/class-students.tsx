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
      <Card>
        <CardHeader>
          <CardTitle className="font-bold capitalize">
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
                  className="pl-10"
                  placeholder="Lọc theo tên hoặc mã số..."
                />
              </div>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0"
              >
                <MdOutlineFilterList className="size-5" />
              </Button>
              <Button className="flex items-center gap-2">
                <MdOutlinePersonAdd className="size-4" />
                Thêm học sinh
              </Button>
            </div>
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow className="border-none hover:bg-transparent">
                  <TableHead className="h-auto p-5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    HỌC SINH
                  </TableHead>
                  <TableHead className="h-auto p-5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    MÃ HỌC SINH
                  </TableHead>
                  <TableHead className="h-auto p-5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    CHUYÊN CẦN
                  </TableHead>
                  <TableHead className="h-auto p-5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    HỌC LỰC
                  </TableHead>
                  <TableHead className="h-auto p-5 text-center text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    THAO TÁC
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student, idx) => (
                  <TableRow
                    key={idx}
                    className="group border-none transition-colors hover:bg-muted/50"
                  >
                    <TableCell className="p-5">
                      <div className="flex items-center gap-4">
                        <div className="flex size-12 items-center justify-center rounded-2xl bg-slate-900 shadow-lg">
                          <div className="flex size-8 items-center justify-center rounded-lg bg-slate-800 text-[10px] font-bold text-white">
                            {student.name[0]}
                          </div>
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-sm font-bold text-foreground">
                            {student.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {student.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="p-5 align-middle">
                      <span className="font-mono text-sm font-medium text-[#64748B]">
                        {student.id}
                      </span>
                    </TableCell>
                    <TableCell className="p-5 align-middle">
                      <div className="flex items-center gap-3">
                        <Progress
                          value={student.attendance}
                          className={`h-2.5 w-24 ${student.attendance > 90 ? 'bg-muted' : 'bg-orange-100'}`}
                          indicatorClassName={
                            student.attendance > 90
                              ? 'bg-primary'
                              : 'bg-orange-600'
                          }
                        />
                        <span className="text-sm font-bold text-[#1E293B]">
                          {student.attendance}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="p-5 align-middle">
                      <Badge variant={student.grade === 'XUẤT SẮC' ? 'default' : 'secondary'}>
                        {student.grade}
                      </Badge>
                    </TableCell>
                    <TableCell className="p-5 text-center align-middle">
                      <Button
                        variant="link"
                        className="h-auto p-0 text-sm font-bold text-primary hover:no-underline"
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
