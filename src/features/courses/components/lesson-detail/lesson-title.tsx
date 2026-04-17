import { IconMenu2, IconSchool } from '@tabler/icons-react'
import { Button } from '#/components/ui/button'
import { Progress } from '#/components/ui/progress'
import { Separator } from '#/components/ui/separator'

export function LessonTitle() {
  const lessonsCompleted = 15
  const totalLessons = 42
  const progressValue = (lessonsCompleted / totalLessons) * 100

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur supports-backdrop-filter:bg-background/60 lg:px-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="lg:hidden">
          <IconMenu2 className="size-5" />
        </Button>
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <IconSchool className="size-5" />
          </div>
          <div>
            <h1 className="text-sm font-black tracking-tight lg:text-base">
              Nền tảng Hệ thống Thiết kế
            </h1>
            <p className="hidden text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 lg:block">
              Chương 2: Typography & Color
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden w-48 flex-col gap-1.5 lg:flex">
          <div className="flex items-center justify-between text-[11px] font-bold text-muted-foreground">
            <span>Tiến độ bài học</span>
            <span className="text-primary">{lessonsCompleted}/{totalLessons}</span>
          </div>
          <Progress value={progressValue} className="h-1.5 shadow-none bg-primary/10" />
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" className="rounded-xl font-black px-6 shadow-xs active:scale-95 transition-all">
            Hoàn thành
          </Button>
        </div>
      </div>
    </header>
  )
}
