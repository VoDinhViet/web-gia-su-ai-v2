import type { ReactNode } from 'react'
import { IconSchool, IconUser } from '@tabler/icons-react'

import { Badge } from '#/components/ui/badge'

interface ClassDetailTitleProps {
  title: string
  status: string
  level: string
  leadTeacher: string
  children?: ReactNode
}

export function ClassDetailTitle({
  title,
  status,
  level,
  leadTeacher,
  children,
}: ClassDetailTitleProps) {
  return (
    <section className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">
            {title}
          </h1>
          <Badge className="bg-orange-900/90 h-6 text-white">
            <span className="size-1.5 animate-pulse rounded-full bg-white"></span>
            {status}
          </Badge>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <IconSchool className="size-4" />
            {level}
          </span>
          <span className="flex items-center gap-1.5">
            <IconUser className="size-4" />
            Chủ nhiệm:{' '}
            <span className="font-semibold text-primary">{leadTeacher}</span>
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3">{children}</div>
    </section>
  )
}
