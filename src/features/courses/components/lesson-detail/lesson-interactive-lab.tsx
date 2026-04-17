import { IconArrowRight, IconClipboardList, IconPalette } from '@tabler/icons-react'
import { Button } from '#/components/ui/button'

export function LessonInteractiveLab() {
  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-8 bg-white dark:bg-card rounded-3xl p-8 lg:p-10 relative overflow-hidden border border-border/40 shadow-sm transition-all hover:shadow-md">
        <div className="absolute top-0 right-0 w-48 h-full opacity-[0.03] text-primary">
          <IconPalette className="size-48 translate-y-12 translate-x-12 rotate-12" />
        </div>
        <span className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary text-[10px] font-black rounded-lg mb-6 uppercase tracking-widest">
          Phòng thực hành
        </span>
        <h2 className="text-2xl font-black text-foreground mb-3 leading-tight">Thực hành xây dựng bảng màu</h2>
        <p className="text-muted-foreground font-medium mb-8 max-w-md">Xây dựng hệ thống màu sắc Semantic cho ứng dụng thực tế bằng công cụ trực quan và hiện đại.</p>
        <Button className="rounded-xl px-8 py-6 font-black bg-foreground text-background hover:bg-foreground/90 transition-all flex items-center gap-2 group shadow-none">
          Bắt đầu thực hành
          <IconArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </Button>
      </div>

      <div className="col-span-12 lg:col-span-4 bg-primary rounded-3xl p-8 lg:p-10 flex flex-col justify-between text-white relative overflow-hidden shadow-lg shadow-primary/20">
        <div className="relative z-10">
          <IconClipboardList className="text-white/40 mb-4 size-10" />
          <h2 className="text-2xl font-black leading-tight">Bài tập <br />tổng kết</h2>
        </div>
        <div className="mt-8 relative z-10">
          <div className="flex items-center justify-between text-xs font-bold mb-3 text-white/70 uppercase tracking-widest">
            <span>Thời hạn</span>
            <span>Còn 2 ngày</span>
          </div>
          <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white w-3/4 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
          </div>
        </div>
        {/* Abstract background element */}
        <div className="absolute -right-8 -top-8 size-48 bg-white/10 rounded-full blur-3xl" />
      </div>
    </div>
  )
}
