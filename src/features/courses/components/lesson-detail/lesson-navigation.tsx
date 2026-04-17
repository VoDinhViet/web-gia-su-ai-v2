import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import { Button } from '#/components/ui/button'

interface LessonNavigationProps {
  onNext?: () => void
  onPrev?: () => void
  isFirst?: boolean
  isLast?: boolean
}

export function LessonNavigation({ onNext, onPrev, isFirst, isLast }: LessonNavigationProps) {
  return (
    <div className="flex items-center justify-between p-2">
      <Button 
        variant="ghost" 
        onClick={onPrev}
        disabled={isFirst}
        className="px-6 h-12 rounded-xl font-bold text-muted-foreground hover:text-primary transition-all active:scale-95 disabled:opacity-20"
      >
        <IconArrowLeft size={18} className="mr-2" />
        Phần trước
      </Button>
      <div className="flex items-center gap-4">
        {!isLast && (
          <span className="hidden sm:block text-[10px] font-black uppercase tracking-widest text-muted-foreground/30">Học tiếp</span>
        )}
        <Button 
          onClick={onNext}
          className="px-8 h-12 rounded-xl font-black bg-primary text-white hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-primary/20"
        >
          {isLast ? 'Hoàn thành bài học' : 'Phần tiếp theo'}
          <IconArrowRight size={18} className="ml-2" />
        </Button>
      </div>
    </div>
  )
}
