import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import { Card, CardContent } from '#/components/ui/card'
import { Button } from '#/components/ui/button'
import { cn } from '#/lib/utils'
import { Badge } from '#/components/ui/badge'

export function LessonExercise() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Card className="rounded-[40px] border-none shadow-[0_20px_50px_-20px_rgba(0,0,0,0.1)] bg-white overflow-hidden relative">
        {/* Top Accent Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#8b4513]" />

        <CardContent className="p-10 lg:p-14 space-y-10">
          <div className="space-y-8">
             <div className="flex items-center gap-4">
                <Badge className="bg-muted text-foreground/40 border-none text-[10px] uppercase font-black px-4 py-2 rounded-lg tracking-widest">
                  Câu hỏi 04
                </Badge>
             </div>

             <h3 className="text-2xl font-black text-foreground/90 lg:leading-tight max-w-4xl">
               Khi áp dụng nguyên tắc "Quiet Authority" trong thiết kế Academic Atelier, yếu tố nào dưới đây là quan trọng nhất để tạo ra sự phân tách không gian mà không dùng đường kẻ?
             </h3>

             <div className="grid gap-4 max-w-3xl">
                <ChoiceItem 
                  label="Sử dụng độ đổ bóng (box-shadow) cực mạnh để tạo khối." 
                />
                <ChoiceItem 
                  label="Tận dụng 'Tonal Stacking' và thay đổi nhẹ màu nền (background shifts)." 
                />
                <ChoiceItem 
                  label="Tăng kích thước font chữ tiêu đề lên cực đại để gây chú ý." 
                  selected
                />
                <ChoiceItem 
                   label="Duy trì lưới 12 cột đồng nhất trên tất cả các trang." 
                />
             </div>
          </div>
        </CardContent>
      </Card>

      {/* Quiz Footer Navigation */}
      <div className="flex items-center justify-between gap-6 px-2">
         <Button variant="outline" className="bg-[#cfe8f3] border-none text-[#1b4353] rounded-[24px] px-8 py-7 font-black h-auto flex items-center gap-3 hover:bg-[#cfe8f3]/80 shadow-none">
            <IconArrowLeft size={20} />
            Câu trước
         </Button>

         <button className="text-sm font-black text-foreground/40 hover:text-foreground transition-colors uppercase tracking-widest">
            Bỏ qua câu này
         </button>

         <Button className="bg-[#0052cc] border-none text-white rounded-[24px] px-10 py-7 font-black h-auto flex items-center gap-3 hover:bg-[#0052cc]/90 shadow-xl shadow-blue-500/20">
            Câu kế tiếp
            <IconArrowRight size={20} />
         </Button>
      </div>
    </div>
  )
}

function ChoiceItem({ label, selected = false }: { label: string, selected?: boolean }) {
  return (
    <div className={cn(
      "p-6 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-4 group",
      selected 
        ? "border-[#0052cc] bg-[#f0f7ff] ring-4 ring-blue-500/5 shadow-sm" 
        : "border-muted-foreground/10 bg-[#f8f9fa] hover:border-[#0052cc]/30 hover:bg-white"
    )}>
       <div className={cn(
        "size-6 rounded-full border-2 flex items-center justify-center transition-all shrink-0",
        selected 
          ? "border-[#0052cc] bg-[#0052cc]" 
          : "border-muted-foreground/30 group-hover:border-[#0052cc]/50"
      )}>
        {selected && <div className="size-2 bg-white rounded-full" />}
      </div>
      <span className={cn(
        "text-base font-bold transition-colors leading-relaxed",
        selected ? "text-[#1b4353]" : "text-foreground/70"
      )}>
        {label}
      </span>
    </div>
  )
}
