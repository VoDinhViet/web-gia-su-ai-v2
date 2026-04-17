import { useParams } from '@tanstack/react-router'
import { 
  IconUser, 
  IconChevronDown, 
  IconInfoCircle, 
  IconLayout, 
  IconSettings, 
  IconCircleCheck, 
  IconBook, 
  IconStarFilled 
} from '@tabler/icons-react'

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '#/components/ui/accordion'
import { Progress } from '#/components/ui/progress'
import { Button } from '#/components/ui/button'
import { cn } from '#/lib/utils'

export function CourseSyllabus() {
  const { courseId } = useParams({ from: '/(courses)/courses/$courseId' })

  return (
    <div className="flex flex-col gap-8">
      {/* Profile Card */}
      <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
        <div className="size-12 overflow-hidden rounded-full bg-muted">
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
            alt="User avatar" 
            className="size-full object-cover"
          />
        </div>
        <div className="flex-1 space-y-1">
          <h4 className="text-sm font-bold text-foreground">Lộ trình học tập</h4>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[10px] font-bold text-primary">
              <span>Tiến độ: 65%</span>
            </div>
            <Progress value={65} className="h-1 bg-primary/10 shadow-none" />
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex flex-col gap-2">
        <MenuNavItem 
          icon={<IconInfoCircle size={18} />} 
          label="Giới thiệu" 
        />
        
        <Accordion type="single" collapsible defaultValue="ui-structure">
          <AccordionItem value="ui-structure" className="border-none">
            <AccordionTrigger className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-foreground/70 hover:bg-muted/50 hover:no-underline data-[state=open]:bg-primary/[0.03] data-[state=open]:text-primary transition-all group shadow-none">
              <IconLayout size={18} className="shrink-0" />
              <span className="flex-1 text-left">Cấu trúc UI</span>
            </AccordionTrigger>
            <AccordionContent className="pb-2 pt-1 pl-11">
              <div className="flex flex-col gap-1 border-l-2 border-primary/10 ml-2 pt-2">
                <SubMenuItem label="Lý thuyết căn bản" active />
                <SubMenuItem label="Thực hành xây dựng..." />
                <SubMenuItem label="Bài tập tổng kết" />
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <MenuNavItem 
          icon={<IconSettings size={18} />} 
          label="Logic Component" 
        />
        <MenuNavItem 
          icon={<IconSettings size={18} />} 
          label="Navigation Shell" 
        />
         <MenuNavItem 
          icon={<IconCircleCheck size={18} />} 
          label="Tổng kết" 
        />
      </nav>

      {/* Promotion Card */}
      <div className="mt-auto rounded-3xl bg-primary p-6 text-white shadow-xl shadow-primary/20">
        <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-white/20">
          <IconStarFilled size={20} className="text-white" />
        </div>
        <h4 className="mb-2 text-base font-black">Bài tập thực hành</h4>
        <p className="mb-6 text-[13px] font-medium leading-relaxed opacity-80">
          Nâng cao kỹ năng với bộ sưu tập các bài tập thiết kế hệ thống thực tế.
        </p>
        <Button className="w-full rounded-xl bg-white font-black text-primary hover:bg-white/90 shadow-none py-6">
          Ghi chú bài học
        </Button>
      </div>
    </div>
  )
}

function MenuNavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={cn(
      "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-all cursor-pointer",
      active 
        ? "bg-primary/[0.03] text-primary" 
        : "text-foreground/70 hover:bg-muted/50"
    )}>
      <div className="shrink-0">{icon}</div>
      <span>{label}</span>
    </div>
  )
}

function SubMenuItem({ label, active = false }: { label: string, active?: boolean }) {
  return (
    <div className={cn(
      "relative flex items-center px-6 py-2.5 text-sm font-bold transition-all cursor-pointer before:absolute before:left-[-1px] before:top-1/2 before:size-1.5 before:-translate-y-1/2 before:rounded-full",
      active 
        ? "text-primary before:bg-primary" 
        : "text-foreground/40 hover:text-foreground/70 before:bg-transparent"
    )}>
      {label}
    </div>
  )
}
