import { IconSchool, IconUser } from '@tabler/icons-react'

import { Badge } from '#/components/ui/badge'

interface ClassDetailHeaderProps {
  title: string
  status: string
  level: string
  leadTeacher: string
  children?: React.ReactNode
}

export function ClassDetailHeader({
  title,
  status,
  level,
  leadTeacher,
  children,
}: ClassDetailHeaderProps) {
  return (
    <section className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <div className="space-y-2 text-right">
        <div className="flex flex-row items-center gap-3">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">
            {title}
          </h1>
          <Badge className="flex flex-row items-center gap-1.5 rounded-full border-none bg-orange-900/90 px-4 py-1 text-xs font-bold text-white shadow-sm ring-1 ring-white/10">
            <span className="size-1.5 animate-pulse rounded-full bg-white"></span>
            {status}
          </Badge>
        </div>
        <div className="flex flex-row-reverse flex-wrap items-center gap-4 text-sm font-medium text-muted-foreground">
          <span className="flex flex-row-reverse items-center gap-1.5">
            <IconSchool className="size-4" />
            {level}
          </span>
          <span className="flex flex-row-reverse items-center gap-1.5">
            <IconUser className="size-4" />
            Chủ nhiệm:{' '}
            <span className="font-semibold text-primary">{leadTeacher}</span>
          </span>
        </div>
      </div>
      <div className="flex flex-row-reverse items-center gap-3">{children}</div>
    </section>
  )
}
