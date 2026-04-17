import { IconBook } from '@tabler/icons-react'

interface LessonTextProps {
  title: string
  content: string[]
}

export function LessonText({ content }: LessonTextProps) {
  return (
    <article className="bg-white rounded-[32px] p-8 lg:p-12 shadow-sm border border-black/5">
      <div className="mb-6 inline-flex items-center gap-3 rounded-full bg-primary/10 px-6 py-2 text-xs font-black uppercase tracking-widest text-primary">
        <IconBook size={18} />
        <span>Tài liệu lý thuyết</span>
      </div>

      <div className="space-y-6">
        {content.map((paragraph, index) => (
          <p key={index} className="text-lg leading-relaxed text-muted-foreground/80 font-medium">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-muted/30 p-6 border-l-4 border-primary">
        <h4 className="mb-2 text-base font-bold text-foreground">💡 Lưu ý quan trọng</h4>
        <p className="text-sm font-medium text-muted-foreground leading-relaxed">
          Nội dung này là nền tảng cho phần chuyên sâu tiếp theo. Hãy đảm bảo bạn đã nắm vững các khái niệm cơ bản trước khi nhấn "Phần tiếp theo".
        </p>
      </div>
    </article>
  )
}
