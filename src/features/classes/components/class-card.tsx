import { Link } from '@tanstack/react-router'
import { MdOutlineArrowForward, MdOutlineEdit } from 'react-icons/md'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import type { TeachingClass } from '#/features/classes/types/class.types'

const STATUS_LABEL: Record<string, string> = {
  draft: 'Bản nháp',
  open: 'Đang mở',
  ongoing: 'Đang giảng dạy',
}

const LEVEL_LABEL: Record<string, string> = {
  'grade-6': 'Lớp 6',
  'grade-7': 'Lớp 7',
  'grade-8': 'Lớp 8',
  'grade-9': 'Lớp 9',
  'grade-10': 'Lớp 10',
  'grade-11': 'Lớp 11',
  'grade-12': 'Lớp 12',
}

interface ClassCardProps {
  item: TeachingClass
}

export function ClassCard({ item }: ClassCardProps) {

  return (
    <Card className="border-none relative py-0 h-full flex flex-col">
      {/* Cover image */}
      <div className="absolute inset-0 z-30 aspect-video " />
      <img
        src="https://avatar.vercel.sh/shadcn1"
        alt="Event cover"
        className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40 rounded-t-lg"
      />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">{STATUS_LABEL[item.status]}</Badge>
        </CardAction>
        <CardTitle>{item.name}</CardTitle>
        <CardDescription>
          A practical talk on component APIs, accessibility, and shipping
          faster.
        </CardDescription>
      </CardHeader>
      {/* Info grid */}
      <div className="grid grid-cols-2 gap-y-3 px-5 py-4 flex-1 content-start">
        <InfoItem label="Khối" value={LEVEL_LABEL[item.level]} />
        <InfoItem label="Phòng" value={item.room} />
        <InfoItem label="Sĩ số" value={`${item.studentCount} Học sinh`} />
        <InfoItem label="Lịch học" value={item.schedule.split(',')[0]} />
      </div>
      {/* Action */}
      <CardFooter className="px-5 pb-5 mt-auto flex gap-3">
        <Button variant="outline" className="flex-1">
          <MdOutlineEdit className="size-4 mr-2" />
          Chỉnh sửa
        </Button>
        <Button className="flex-1" asChild>
          <Link to="/classes/$classId" params={{ classId: item.id }}>
            Chi tiết
            <MdOutlineArrowForward className="size-4 ml-2" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-0.5">
      <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <p className="text-sm font-bold text-foreground">{value}</p>
    </div>
  )
}
