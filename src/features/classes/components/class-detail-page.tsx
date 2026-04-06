import {
  Archive,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Edit2,
  Filter,
  GraduationCap,
  Search,
  TrendingUp,
  User,
  Users,
} from 'lucide-react'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardContent,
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

export default function ClassDetailPage() {
  return (
    <main className="min-h-screen space-y-10 p-6 md:p-10">
      {/* Class Header */}
      <section className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground">
              Lý Thuyết Nâng Cao A
            </h1>
            <Badge
              variant="secondary"
              className="flex items-center gap-1.5 bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
            >
              <span className="size-1.5 animate-pulse rounded-full bg-emerald-500"></span>
              Đang hoạt động
            </Badge>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <GraduationCap className="size-4" />
              Khối 12
            </span>
            <span className="flex items-center gap-1.5">
              <User className="size-4" />
              Chủ nhiệm: <span className="font-semibold text-primary">Elena Rodriguez</span>
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" className="h-11 rounded-xl px-6 font-semibold">
            <Edit2 className="mr-2 size-4" />
            Chỉnh sửa lớp
          </Button>
          <Button
            variant="outline"
            className="group h-11 rounded-xl px-6 font-semibold hover:border-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <Archive className="mr-2 size-4 group-hover:text-destructive" />
            Lưu trữ
          </Button>
        </div>
      </section>

      {/* Stats Overview - Bento Grid Style */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card className="flex h-40 flex-col justify-between overflow-hidden border-none bg-card p-6 shadow-sm ring-1 ring-border transition-transform hover:scale-[1.01]">
          <div className="flex items-start justify-between">
            <div className="rounded-xl bg-primary/10 p-2 text-primary">
              <Users className="size-5" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
              SĨ SỐ
            </span>
          </div>
          <div>
            <p className="text-3xl font-bold tracking-tight text-foreground">24/25</p>
            <p className="text-sm font-medium text-muted-foreground">Tổng số học sinh</p>
          </div>
        </Card>

        <Card className="flex h-40 flex-col justify-between overflow-hidden border-none bg-card p-6 shadow-sm ring-1 ring-border transition-transform hover:scale-[1.01]">
          <div className="flex items-start justify-between">
            <div className="rounded-xl bg-amber-100 p-2 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
              <CalendarCheck className="size-5" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
              CHUYÊN CẦN
            </span>
          </div>
          <div>
            <p className="text-3xl font-bold tracking-tight text-foreground">94%</p>
            <p className="text-sm font-medium text-muted-foreground">Tỷ lệ đi học trung bình</p>
          </div>
        </Card>

        <Card className="flex h-40 flex-col justify-between overflow-hidden border-none bg-card p-6 shadow-sm ring-1 ring-border transition-transform hover:scale-[1.01]">
          <div className="flex items-start justify-between">
            <div className="rounded-xl bg-primary/10 p-2 text-primary">
              <TrendingUp className="size-5" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
              CHƯƠNG TRÌNH
            </span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <p className="text-3xl font-bold tracking-tight text-foreground">65%</p>
              <Progress value={65} className="h-2 flex-1" />
            </div>
            <p className="text-sm font-medium text-muted-foreground">Tiến độ giáo trình</p>
          </div>
        </Card>
      </section>

      {/* Courses Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Chương trình học</h2>
          <Button variant="link" className="h-auto p-0 font-semibold text-primary">
            Quản lý học phần <ArrowRight className="ml-1 size-4" />
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Course Card 1 */}
          <Card className="relative overflow-hidden border-none bg-card transition-all hover:shadow-md">
            <div className="absolute top-0 left-0 h-1 w-1/3 bg-primary" />
            <CardHeader className="flex flex-row items-start justify-between space-y-0 p-6">
              <CardTitle className="pr-4 text-lg font-bold leading-tight">
                Nhập môn Giải tích
              </CardTitle>
              <Badge variant="outline" className="h-5 rounded px-1.5 text-[10px] font-bold">
                BẮT BUỘC
              </Badge>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <div className="mb-6 space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="size-4" />
                  <span>Dr. Marcus Thorne</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <BookOpen className="size-4" />
                  <span>3 Tín chỉ</span>
                </div>
              </div>
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="size-8 rounded-full border-2 border-background bg-muted"
                  />
                ))}
                <div className="flex size-8 items-center justify-center rounded-full border-2 border-background bg-muted text-[10px] font-bold">
                  +22
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Course Card 2 */}
          <Card className="relative overflow-hidden border-none bg-card transition-all hover:shadow-md">
            <div className="absolute top-0 left-0 h-1 w-full bg-amber-500" />
            <CardHeader className="flex flex-row items-start justify-between space-y-0 p-6">
              <CardTitle className="pr-4 text-lg font-bold leading-tight">
                Thực hành Vật lý ứng dụng
              </CardTitle>
              <Badge variant="secondary" className="h-5 rounded px-1.5 text-[10px] font-bold">
                TỰ CHỌN
              </Badge>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <div className="mb-6 space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="size-4" />
                  <span>Prof. Sarah Jenkins</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <BookOpen className="size-4" />
                  <span>2 Tín chỉ</span>
                </div>
              </div>
              <div className="flex -space-x-2">
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className="size-8 rounded-full border-2 border-background bg-muted"
                  />
                ))}
                <div className="flex size-8 items-center justify-center rounded-full border-2 border-background bg-muted text-[10px] font-bold">
                  +12
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Course Card 3 */}
          <Card className="relative overflow-hidden border-none bg-card transition-all hover:shadow-md">
            <div className="absolute top-0 left-0 h-1 w-2/3 bg-primary" />
            <CardHeader className="flex flex-row items-start justify-between space-y-0 p-6">
              <CardTitle className="pr-4 text-lg font-bold leading-tight">
                Kinh tế vĩ mô nâng cao
              </CardTitle>
              <Badge variant="outline" className="h-5 rounded px-1.5 text-[10px] font-bold">
                BẮT BUỘC
              </Badge>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <div className="mb-6 space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="size-4" />
                  <span>James Aris</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <BookOpen className="size-4" />
                  <span>4 Tín chỉ</span>
                </div>
              </div>
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="size-8 rounded-full border-2 border-background bg-muted"
                  />
                ))}
                <div className="flex size-8 items-center justify-center rounded-full border-2 border-background bg-muted text-[10px] font-bold">
                  +20
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Student Roster Table */}
      <section className="rounded-3xl border bg-muted/30 p-1 shadow-sm">
        <div className="rounded-3xl bg-card p-8">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Danh sách học sinh
              </h2>
              <p className="text-sm font-medium text-muted-foreground">
                24 Học sinh đang theo học lớp Lý Thuyết Nâng Cao A
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative flex-1 md:w-64 md:flex-none">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/60" />
                <Input
                  className="h-10 rounded-xl bg-muted/50 pl-10 ring-offset-background"
                  placeholder="Lọc theo tên hoặc mã số..."
                />
              </div>
              <Button variant="secondary" size="icon" className="size-10 rounded-xl">
                <Filter className="size-4" />
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table className="border-separate border-spacing-y-3">
              <TableHeader>
                <TableRow className="border-none hover:bg-transparent">
                  <TableHead className="h-10 bg-muted/50 px-4 text-[10px] font-bold tracking-widest text-muted-foreground/70 first:rounded-l-xl">
                    HỌC SINH
                  </TableHead>
                  <TableHead className="h-10 bg-muted/50 px-4 text-[10px] font-bold tracking-widest text-muted-foreground/70">
                    MÃ HỌC SINH
                  </TableHead>
                  <TableHead className="h-10 bg-muted/50 px-4 text-[10px] font-bold tracking-widest text-muted-foreground/70">
                    CHUYÊN CẦN
                  </TableHead>
                  <TableHead className="h-10 bg-muted/50 px-4 text-[10px] font-bold tracking-widest text-muted-foreground/70">
                    HỌC LỰC
                  </TableHead>
                  <TableHead className="h-10 bg-muted/50 px-4 text-right text-[10px] font-bold tracking-widest text-muted-foreground/70 last:rounded-r-xl">
                    THAO TÁC
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student, idx) => (
                  <TableRow
                    key={idx}
                    className="group border-none transition-all hover:bg-muted/50"
                  >
                    <TableCell className="px-4 py-4 first:rounded-l-xl">
                      <div className="flex items-center gap-3">
                        <div className="size-10 overflow-hidden rounded-full bg-muted shadow-inner">
                          {/* Avatar placeholder */}
                          <div className="flex size-full items-center justify-center font-bold text-muted-foreground">
                            {student.name[0]}
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-foreground">{student.name}</p>
                          <p className="text-xs text-muted-foreground/70">{student.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="px-4 py-4">
                      <span className="font-mono text-sm text-muted-foreground">{student.id}</span>
                    </TableCell>
                    <TableCell className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                          <div
                            className={`h-full ${student.attendance > 90 ? 'bg-primary' : 'bg-amber-500'}`}
                            style={{ width: `${student.attendance}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold">{student.attendance}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-4 py-4">
                      <Badge
                        className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wide border-none ${
                          student.grade === 'XUẤT SẮC'
                            ? 'bg-primary/10 text-primary'
                            : 'bg-secondary text-secondary-foreground'
                        }`}
                      >
                        {student.grade}
                      </Badge>
                    </TableCell>
                    <TableCell className="px-4 py-4 text-right last:rounded-r-xl">
                      <Button variant="ghost" className="h-8 font-bold text-primary hover:bg-primary/5">
                        Xem hồ sơ
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-8 flex items-center justify-between text-sm font-medium text-muted-foreground">
            <span>Hiển thị 3 trên 24 học sinh</span>
            <div className="flex gap-2">
              <Button variant="secondary" size="icon" className="size-8 rounded-lg bg-muted text-foreground">
                1
              </Button>
              <Button variant="ghost" size="icon" className="size-8 rounded-lg">
                2
              </Button>
              <Button variant="ghost" size="icon" className="size-8 rounded-lg">
                3
              </Button>
              <Button variant="ghost" size="icon" className="size-8 rounded-lg">
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

const students = [
  {
    name: 'Adrian Thorne',
    email: 'adrian.thorne@academy.edu',
    id: '#ST-2024-089',
    attendance: 98,
    grade: 'XUẤT SẮC',
  },
  {
    name: 'Elena V.',
    email: 'elena.v@academy.edu',
    id: '#ST-2024-112',
    attendance: 92,
    grade: 'XUẤT SẮC',
  },
  {
    name: 'J. Rossi',
    email: 'j.rossi@academy.edu',
    id: '#ST-2024-045',
    attendance: 78,
    grade: 'KHÁ',
  },
]
