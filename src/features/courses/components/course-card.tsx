import { Link } from '@tanstack/react-router'
import { MdOutlineArrowForward, MdOutlineHistory } from 'react-icons/md'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { Progress } from '#/components/ui/progress'
import { cn } from '#/lib/utils'

interface CourseCardProps {
  id: string
  category: string
  status: string
  title: string
  instructor: string
  progress: number
  thumbnail: string
}

export function CourseCard({
  id,
  category,
  status,
  title,
  instructor,
  progress,
  thumbnail,
}: CourseCardProps) {
  const isCompleted = status === 'Hoàn thành'

  return (
    <Card className="max-w-md pt-0 overflow-hidden group transition-shadow hover:shadow-md">
      <CardContent className="px-0 relative">
        <img
          alt={title}
          className={cn(
            'aspect-video h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105',
            isCompleted && 'grayscale-[0.4]',
          )}
          src={thumbnail}
        />
        <Badge className="absolute right-4 top-4 border-none bg-white/90 text-[10px] font-black uppercase tracking-wider text-primary shadow-sm backdrop-blur-sm hover:bg-white text-primary hover:text-primary">
          {category}
        </Badge>
        <div className="absolute bottom-4 left-4">
          <div
            className={cn(
              'flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider backdrop-blur-md',
              isCompleted
                ? 'bg-emerald-500/90 text-white'
                : 'bg-primary/90 text-white',
            )}
          >
            <div
              className={cn(
                'size-1.5 rounded-full bg-white',
                !isCompleted && 'animate-pulse',
              )}
            />
            {status}
          </div>
        </div>
      </CardContent>
      <CardHeader className="space-y-1">
        <CardTitle className="transition-colors line-clamp-2 text-lg font-bold leading-tight group-hover:text-primary">
          {title}
        </CardTitle>
        <CardDescription className="flex items-center gap-2 text-sm">
          <div className="size-1.5 rounded-full bg-muted-foreground/30" />
          {instructor}
        </CardDescription>
      </CardHeader>
      <CardFooter className="flex-col items-stretch gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground">
            <span>Tiến độ</span>
            <span
              className={cn(isCompleted ? 'text-emerald-600' : 'text-primary')}
            >
              {progress}%
            </span>
          </div>
          <Progress value={progress} className="h-1.5" />
        </div>
        <Link to="/courses/$courseId" params={{ courseId: id }} className="w-full">
          <Button
            variant={isCompleted ? 'secondary' : 'default'}
            className="w-full"
          >
            {isCompleted ? (
              <>
                <MdOutlineHistory className="mr-2 size-4" /> Xem lại
              </>
            ) : (
              <>
                <MdOutlineArrowForward className="mr-2 size-4" /> Tiếp tục
              </>
            )}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
