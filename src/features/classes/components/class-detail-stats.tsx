import {
  MdOutlineAnalytics,
  MdOutlineEventAvailable,
  MdOutlineGroups,
} from 'react-icons/md'

import { Card, CardContent } from '#/components/ui/card'
import { Progress } from '#/components/ui/progress'

interface ClassDetailStatsProps {
  enrollment: { current: number; total: number }
  attendance: number
  progress: number
}

export function ClassDetailStats({
  enrollment,
  attendance,
  progress,
}: ClassDetailStatsProps) {
  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {/* Sĩ số */}
      <Card className="ring-0 shadow-sm">
        <CardContent>
          <div className="flex items-start justify-between">
            <div className="rounded-lg bg-primary/10 p-2 text-primary">
              <MdOutlineGroups className="size-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
              SĨ SỐ
            </span>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-bold tracking-tight text-foreground">
              {enrollment.current}/{enrollment.total}
            </p>
            <p className="text-sm font-medium text-muted-foreground">
              Tổng số học sinh
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Chuyên cần */}
      <Card className="ring-0 shadow-sm">
        <CardContent>
          <div className="flex items-start justify-between">
            <div className="rounded-lg bg-[#FDE8E4] p-2 text-[#A1412A]">
              <MdOutlineEventAvailable className="size-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
              CHUYÊN CẦN
            </span>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-bold tracking-tight text-foreground">
              {attendance}%
            </p>
            <p className="text-sm font-medium text-muted-foreground">
              Tỷ lệ đi học trung bình
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Chương trình */}
      <Card className="ring-0 shadow-sm">
        <CardContent>
          <div className="flex items-start justify-between">
            <div className="rounded-lg bg-[#E8F0FE] p-2 text-[#0047AB]">
              <MdOutlineAnalytics className="size-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
              CHƯƠNG TRÌNH
            </span>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2">
              <p className="text-3xl font-bold tracking-tight text-foreground">
                {progress}%
              </p>
              <Progress value={progress} className="h-2 flex-1" />
            </div>
            <p className="text-sm font-medium text-muted-foreground">
              Tiến độ giáo trình
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
