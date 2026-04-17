import { Link } from '@tanstack/react-router'
import {
  IconCheck,
  IconFileText,
  IconLock,
  IconPlayerPlay,
} from '@tabler/icons-react'

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '#/components/ui/accordion'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
  ItemGroup,
} from '#/components/ui/item'
import { cn } from '#/lib/utils'

export interface CourseInitItemProps {
  lessonId: string
  title: string
  duration: string
  type: 'video' | 'quiz' | 'assignment' | string
  isCompleted?: boolean
  isCurrent?: boolean
  isLocked?: boolean
}

export interface CourseInitProps {
  value: string
  title: string
  lessons: number
  duration: string
  status: 'Completed' | 'Learning'
  courseId: string
  items: CourseInitItemProps[]
  isActive?: boolean
}

function CourseInitItem({
  lessonId,
  title,
  duration,
  type,
  courseId,
  isCompleted,
  isCurrent,
  isLocked,
}: CourseInitItemProps & { courseId: string }) {
  const isSpecial = type === 'quiz' || type === 'assignment'

  const item = (
    <Item
      variant="outline"
      className={cn(
        'bg-white py-3 dark:bg-zinc-900 shadow-sm border-border/60',
        isCurrent && 'border-primary/50 ring-1 ring-primary/20',
        !isLocked && 'transition-colors hover:bg-muted/20',
      )}
    >
      <ItemMedia variant="icon">
        <div
          className={cn(
            'flex size-7.5 items-center justify-center rounded-full transition-all',
            isSpecial
              ? 'bg-orange-500/10 text-orange-600'
              : 'bg-primary text-white shadow-sm shadow-primary/20',
          )}
        >
          {isLocked ? (
            <IconLock className="size-3.5" />
          ) : isSpecial ? (
            <IconFileText className="size-4" />
          ) : (
            <IconPlayerPlay className="size-3.5 fill-current" />
          )}
        </div>
      </ItemMedia>

      <ItemContent>
        <ItemTitle className="text-[13px] font-bold tracking-tight text-foreground/80">
          {title}
        </ItemTitle>
      </ItemContent>

      <ItemActions className="gap-4">
        <span className="text-[11px] font-semibold text-muted-foreground/60">
          {duration}
        </span>
        {isCompleted ? (
          <div className="flex size-5.5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
            <IconCheck className="size-3.5 stroke-3.5" />
          </div>
        ) : isLocked ? (
          <IconLock className="size-3.5 opacity-40" />
        ) : (
          <div className="size-5" />
        )}
      </ItemActions>
    </Item>
  )

  if (isLocked) {
    return item
  }

  return (
    <Link
      to="/courses/$courseId/lessons/$lessonId"
      params={{ courseId, lessonId }}
      className="block"
    >
      {item}
    </Link>
  )
}

export function CourseInit({
  value,
  title,
  lessons,
  duration,
  status,
  courseId,
  items,
  isActive = false,
}: CourseInitProps) {
  return (
    <AccordionItem
      value={value}
      className={cn(
        'overflow-hidden rounded-xl border transition-all duration-200',
        isActive ? 'border-primary/20' : 'border-border',
      )}
    >
      <AccordionTrigger
        className={cn(
          'flex flex-row-reverse items-center justify-between gap-4 bg-[#e7e8e9] px-4 py-4 hover:no-underline dark:bg-zinc-800',
          '[&>svg]:data-[slot=accordion-trigger-icon]:mr-0 [&>svg]:data-[slot=accordion-trigger-icon]:text-foreground/40 [&>svg]:data-[slot=accordion-trigger-icon]:shrink-0',
        )}
      >
        <Item variant="default" className="flex-1 flex-nowrap border-none p-0 shadow-none">
          <ItemContent className="gap-0.5 overflow-hidden">
            <ItemTitle className="text-[14px] font-bold tracking-tight text-foreground/90 line-clamp-1 w-full block">
              {title}
            </ItemTitle>
            <ItemDescription className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-tight">
              {lessons} Bài học • {duration}
            </ItemDescription>
          </ItemContent>
          <ItemActions className="ml-auto shrink-0 pr-1">
            {status === 'Completed' ? (
              <div className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-black tracking-tight text-emerald-600 ring-1 ring-emerald-500/20">
                <IconCheck className="size-2.5 stroke-4" />
                <span className="whitespace-nowrap uppercase">Xong</span>
              </div>
            ) : (
              <span className="text-[10px] font-black uppercase tracking-widest text-primary">Học</span>
            )}
          </ItemActions>
        </Item>
      </AccordionTrigger>

      <AccordionContent className="bg-[#e7e8e9] px-4 pb-4 pt-1 dark:bg-zinc-800/10">
        <ItemGroup className="gap-3">
          {items.map((item) => (
            <CourseInitItem key={item.title} courseId={courseId} {...item} />
          ))}
        </ItemGroup>
      </AccordionContent>
    </AccordionItem>
  )
}
