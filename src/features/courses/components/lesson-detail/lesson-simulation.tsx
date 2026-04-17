import { IconEye } from '@tabler/icons-react'
import { Card } from '#/components/ui/card'

interface LessonSimulationProps {
  title: string
  description: string
  htmlCode: string
  cssCode: string
}

export function LessonSimulation({ htmlCode, cssCode }: LessonSimulationProps) {
  return (
    <section className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-2 text-xs font-black text-muted-foreground/40 uppercase tracking-[0.2em] px-2">
          <IconEye size={14} />
          <span>Mô phỏng kết quả</span>
        </div>
        <Card className="min-h-[500px] rounded-[48px] overflow-hidden border-none bg-white shadow-2xl shadow-primary/5 flex items-center justify-center p-12 relative group">
          {/* Simulation Content */}
          <div className="relative z-10 transition-transform duration-500 group-hover:scale-105">
            <style dangerouslySetInnerHTML={{ __html: cssCode }} />
            <div dangerouslySetInnerHTML={{ __html: htmlCode }} />
          </div>

          {/* Decorative Background for Preview */}
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[24px_24px] opacity-40" />
        </Card>
      </div>
    </section>
  )
}
