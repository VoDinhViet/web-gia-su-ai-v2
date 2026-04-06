import type { LucideIcon } from 'lucide-react'

import {
  BookOpenIcon,
  CalendarDaysIcon,
  ClockIcon,
  Users2Icon,
} from 'lucide-react'

import { Badge } from '#/components/ui/badge'
import { Card } from '#/components/ui/card'

interface SummaryCardItem {
  icon: LucideIcon
  backgroundIcon: LucideIcon
  label: string
  value: string | number
  suffix?: string
  badge?: { text: string; variant: 'live' | 'full' | 'pulse' }
  cardClassName: string
  iconHoverClassName?: string
}

function SummaryCard({ item }: { item: SummaryCardItem }) {
  const {
    icon: Icon,
    backgroundIcon: BgIcon,
    label,
    value,
    suffix,
    badge,
    cardClassName,
    iconHoverClassName,
  } = item

  return (
    <Card
      className={`group relative overflow-hidden border-none p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${cardClassName}`}
    >
      <div className="relative z-10 flex h-full flex-col justify-between space-y-4">
        <div className="flex items-center justify-between">
          <div
            className={`rounded-xl bg-white/10 p-2 backdrop-blur-sm ${iconHoverClassName ?? ''}`}
          >
            <Icon className="size-4" />
          </div>
          {badge && <CardBadge badge={badge} />}
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">
            {label}
          </p>
          <h4 className="text-3xl font-black tracking-tight">
            {value}
            {suffix && (
              <span className="text-sm font-bold opacity-40"> {suffix}</span>
            )}
          </h4>
        </div>
      </div>
      <div className="absolute -bottom-4 -right-4 opacity-10 transition-transform duration-500 group-hover:scale-110">
        <BgIcon className="size-24" />
      </div>
    </Card>
  )
}

function CardBadge({ badge }: { badge: SummaryCardItem['badge'] }) {
  if (!badge) return null

  if (badge.variant === 'pulse') {
    return (
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">
          {badge.text}
        </span>
        <div className="size-2 animate-pulse rounded-full bg-emerald-400" />
      </div>
    )
  }

  if (badge.variant === 'live') {
    return (
      <Badge
        variant="secondary"
        className="border-none bg-white/20 text-[10px] text-white"
      >
        {badge.text}
      </Badge>
    )
  }

  return (
    <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">
      {badge.text}
    </div>
  )
}

interface SummaryCardsProps {
  totalClasses: number
  totalStudents: string
  todayClasses: number
  nextSessionTime?: string
}

export function SummaryCards({
  totalClasses,
  totalStudents,
  todayClasses,
  nextSessionTime = '19:00',
}: SummaryCardsProps) {
  const cards: SummaryCardItem[] = [
    {
      icon: BookOpenIcon,
      backgroundIcon: BookOpenIcon,
      label: 'Tổng lớp học',
      value: totalClasses,
      badge: { text: 'Live', variant: 'live' },
      cardClassName: 'bg-primary text-primary-foreground shadow-primary/10',
    },
    {
      icon: Users2Icon,
      backgroundIcon: Users2Icon,
      label: 'Tổng sĩ số học viên',
      value: totalStudents,
      suffix: 'tổng',
      badge: { text: 'Full', variant: 'full' },
      cardClassName: 'bg-primary text-primary-foreground shadow-primary/10',
    },
    {
      icon: CalendarDaysIcon,
      backgroundIcon: ClockIcon,
      label: 'Lịch dạy hôm nay',
      value: todayClasses.toString().padStart(2, '0'),
      suffix: 'lớp phụ trách',
      badge: {
        text: `Tiết tới: ${nextSessionTime}`,
        variant: 'pulse',
      },
      cardClassName: 'bg-slate-900 shadow-slate-900/10',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {cards.map((card) => (
        <SummaryCard key={card.label} item={card} />
      ))}
    </div>
  )
}
