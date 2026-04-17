import {
  IconFileText,
  IconTerminal2,
  IconHelp,
  IconLayoutBoard,
  IconCircleCheck,
} from '@tabler/icons-react'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '#/components/ui/dropdown-menu'
import { Card, CardContent } from '#/components/ui/card'
import { Progress } from '#/components/ui/progress'
import { Button } from '#/components/ui/button'
import { cn } from '#/lib/utils'
import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  Sidebar,
} from '#/components/ui/sidebar'

interface LessonSyllabusProps {
  currentStep: number
  onStepChange: (step: number) => void
}

export function LessonSyllabus({ currentStep, onStepChange }: LessonSyllabusProps) {
  return (
    <Sidebar className="bg-transparent border-r-0" collapsible="none">
      <SidebarHeader className="p-6">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="w-full text-left rounded-2xl bg-transparent transition-all outline-none border-none">
              <div className="flex items-center gap-3 w-full">
                <div className="size-12 rounded-xl bg-slate-900 flex items-center justify-center shrink-0 shadow-md">
                  <IconLayoutBoard
                    size={24}
                    className="text-white opacity-80"
                  />
                </div>
                <div className="flex flex-col min-w-0 pr-2">
                  <h3 className="text-[15px] font-bold text-primary truncate leading-tight">
                    Làm chủ Thiết kế Giao diện
                  </h3>
                  <span className="text-[11px] font-medium text-muted-foreground truncate opacity-80 mt-0.5">
                    Chương 3: Bố cục Nâng cao
                  </span>
                </div>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-[300px] mt-2 rounded-[24px] border-none shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-2">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="font-black text-foreground/30 uppercase tracking-widest text-[9px] px-3 pt-3 pb-2">
                Cấu trúc Chương trình
              </DropdownMenuLabel>

              <DropdownMenuItem className="rounded-xl py-3.5 px-4 focus:bg-emerald-500/[0.03] focus:text-emerald-600 cursor-pointer group/item mb-1">
                <div className="flex items-center justify-between w-full">
                  <div className="flex flex-col">
                    <span className="font-bold text-sm">
                      Chương 1: Nghệ thuật Chữ
                    </span>
                    <span className="text-[10px] text-muted-foreground/50 font-medium">
                      12 Bài học • Đã hoàn thành
                    </span>
                  </div>
                  <div className="size-6 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 scale-90 group-focus/item:scale-100 transition-transform">
                    <IconCircleCheck size={14} />
                  </div>
                </div>
              </DropdownMenuItem>

              <DropdownMenuItem className="rounded-xl py-3.5 px-4 focus:bg-primary/[0.03] focus:text-primary cursor-pointer group/item mb-1">
                <div className="flex items-center justify-between w-full">
                  <div className="flex flex-col">
                    <span className="font-bold text-sm">
                      Chương 2: Hệ thống Màu sắc
                    </span>
                    <span className="text-[10px] text-muted-foreground/50 font-medium">
                      8 Bài học • Tiến độ 45%
                    </span>
                  </div>
                  <div className="px-2 py-0.5 rounded-full bg-primary/10 text-[9px] font-black text-primary group-focus/item:scale-105 transition-transform">
                    45%
                  </div>
                </div>
              </DropdownMenuItem>

              <DropdownMenuSeparator className="opacity-20 my-2 mx-2" />

              <DropdownMenuItem className="rounded-xl py-4 px-4 bg-primary/[0.03] text-primary focus:bg-primary/[0.05] cursor-pointer border border-primary/5">
                <div className="flex items-center justify-between w-full">
                  <div className="flex flex-col">
                    <span className="font-black text-sm">
                      Chương 3: Bố cục Nâng cao
                    </span>
                    <span className="text-[10px] text-primary/60 font-semibold uppercase tracking-tighter">
                      Chương hiện tại
                    </span>
                  </div>
                  <div className="flex gap-1 items-center">
                    <div className="size-1 rounded-full bg-primary animate-pulse" />
                    <div className="size-1 rounded-full bg-primary/40 animate-pulse delay-75" />
                    <div className="size-1 rounded-full bg-primary/10 animate-pulse delay-150" />
                  </div>
                </div>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarHeader>

      {/* Navigation List */}
      <SidebarContent className="px-5 bg-transparent overflow-hidden">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              <SidebarMenuItem>
                <MenuNavItem
                  icon={<IconLayoutBoard size={20} />}
                  label="Giới thiệu"
                  active={currentStep === 0}
                  onClick={() => onStepChange(0)}
                />
              </SidebarMenuItem>
              <SidebarMenuItem>
                <MenuNavItem
                  icon={<IconFileText size={20} />}
                  label="Lý thuyết"
                  active={currentStep === 1}
                  onClick={() => onStepChange(1)}
                />
              </SidebarMenuItem>
              <SidebarMenuItem>
                <MenuNavItem
                  icon={<IconTerminal2 size={20} />}
                  label="Mô phỏng"
                  active={currentStep === 2}
                  onClick={() => onStepChange(2)}
                />
              </SidebarMenuItem>
              <SidebarMenuItem>
                <MenuNavItem
                  icon={<IconHelp size={20} />}
                  label="Kiểm tra Kiến thức"
                  active={currentStep === 3}
                  onClick={() => onStepChange(3)}
                />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Progress Section */}
      <SidebarFooter className="p-6">
        <div className="bg-muted/40 rounded-xl p-5 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-foreground/70">
                Tiến độ Tổng quan
              </span>
              <span className="text-xs font-bold text-primary">75%</span>
            </div>
            <Progress
              value={75}
              className="h-2 bg-black/5 shadow-none border-none"
            />
          </div>
          <Button className="w-full bg-white text-primary hover:bg-white/90 py-5 rounded-lg font-bold text-sm shadow-sm transition-all h-auto">
            Xem Tiến độ
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

function MenuNavItem({
  icon,
  label,
  active = false,
  onClick,
}: {
  icon: React.ReactNode
  label: string
  active?: boolean
  onClick?: () => void
}) {
  return (
    <SidebarMenuButton
      asChild
      isActive={active}
      onClick={onClick}
      className={cn(
        'group flex items-center gap-3 rounded-xl px-5 py-6 transition-all duration-200 cursor-pointer relative h-auto border-none',
        active
          ? 'bg-white shadow-[0_2px_10px_rgba(0,0,0,0.04)] text-primary hover:bg-white'
          : 'bg-transparent text-slate-500 hover:text-slate-700 hover:bg-transparent',
      )}
    >
      <div className="flex items-center gap-3.5 w-full">
        <div
          className={cn(
            'shrink-0 transition-colors',
            active
              ? 'text-primary'
              : 'text-slate-500 group-hover:text-slate-600',
          )}
        >
          {icon}
        </div>

        <span
          className={cn(
            'text-[15px] flex-1 font-semibold',
            active ? 'text-primary' : 'text-slate-600',
          )}
        >
          {label}
        </span>

        {/* Decorative Indicators */}
        {active && (
          <div className="absolute left-0 top-3 bottom-3 w-1 bg-primary rounded-r-md" />
        )}
      </div>
    </SidebarMenuButton>
  )
}
