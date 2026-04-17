import { type IconType } from 'react-icons'
import {
  MdLocalLibrary,
  MdEventAvailable,
  MdPeople,
  MdOutlineLocalLibrary,
  MdOutlineEventAvailable,
  MdOutlinePeople,
} from 'react-icons/md'

import { Card, CardContent } from '#/components/ui/card'
import { cn } from '#/lib/utils'

interface ClassesStatsCardItem {
  icon: IconType
  bgIcon: IconType
  label: string
  value: string | number
  suffix?: string
  cardClassName: string
}

function ClassesStatsCard({ item }: { item: ClassesStatsCardItem }) {
  const {
    icon: Icon,
    bgIcon: BgIcon,
    label,
    value,
    suffix,
    cardClassName,
  } = item

  return (
    <Card className={cn('group relative', cardClassName)}>
      <CardContent>
        <div className="relative z-10 flex h-full flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-white/10 p-2.5 backdrop-blur-sm">
              <Icon className="size-5" />
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest opacity-60">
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
      </CardContent>
    </Card>
  )
}

interface ClassesStatsCardsProps {
  totalClasses: number
  totalStudents: string
  todayClasses: number
  nextSessionTime?: string
}

export function ClassesStatsCards({
  totalClasses,
  totalStudents,
  todayClasses,
}: ClassesStatsCardsProps) {
  const cards: ClassesStatsCardItem[] = [
    {
      icon: MdOutlineLocalLibrary,
      bgIcon: MdLocalLibrary,
      label: 'Tổng lớp học',
      value: totalClasses,
      cardClassName: 'bg-primary text-primary-foreground',
    },
    {
      icon: MdOutlinePeople,
      bgIcon: MdPeople,
      label: 'Tổng sĩ số học viên',
      value: totalStudents,
      suffix: 'tổng',
      cardClassName: 'bg-primary text-primary-foreground',
    },
    {
      icon: MdOutlineEventAvailable,
      bgIcon: MdEventAvailable,
      label: 'Lịch dạy hôm nay',
      value: todayClasses.toString().padStart(2, '0'),
      suffix: 'lớp phụ trách',
      cardClassName: 'bg-secondary',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {cards.map((card) => (
        <ClassesStatsCard key={card.label} item={card} />
      ))}
    </div>
  )
}
