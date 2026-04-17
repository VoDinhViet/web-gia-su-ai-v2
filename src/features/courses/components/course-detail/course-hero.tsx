import { IconPlayerPlay, IconStar } from '@tabler/icons-react'
import { Image } from '@unpic/react'

import { Badge } from '#/components/ui/badge'

export function CourseHero() {
  return (
    <section className="relative flex h-[450px] items-end overflow-hidden rounded-[40px] shadow-2xl">
      {/* Image */}
      <div className="absolute inset-0 z-0">
        <Image
          alt="Banner khóa học"
          className="size-full object-cover"
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop"
          layout="fullWidth"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 grid w-full grid-cols-1 gap-8 p-12 items-end md:grid-cols-3">
        <div className="md:col-span-2">
          <div className="mb-6 flex items-center gap-3">
            <Badge className="bg-primary border-none px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white">
              Bán chạy nhất
            </Badge>
            <Badge className="bg-white/20 border-none px-3 py-1 text-[10px] font-bold text-white backdrop-blur-md">
              UI/UX Design
            </Badge>
          </div>
          <h1 className="mb-6 text-4xl font-black leading-tight text-white tracking-tight md:text-5xl">
            Design System: Xây dựng hệ thống quy chuẩn chuyên nghiệp
          </h1>
          <div className="flex flex-wrap items-center gap-8 text-sm font-medium text-white/90">
            <div className="flex items-center gap-2.5">
              <div className="size-9 rounded-full border-2 border-white/20 bg-white/10 p-0.5 backdrop-blur-sm">
                <div className="size-full rounded-full bg-slate-300" />
              </div>
              <span>Giảng viên: Lê Minh Trí</span>
            </div>
            <div className="flex items-center gap-2">
              <IconPlayerPlay className="size-5 text-primary-foreground/70" />
              <span>42 Bài học</span>
            </div>
            <div className="flex items-center gap-2 text-amber-400">
              <IconStar className="size-5 fill-current" />
              <span className="font-black text-white">4.9</span>
              <span className="font-normal text-white/60">
                (1,280 đánh giá)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
