import { IconBookmark, IconDownload, IconPlayerPlayFilled } from '@tabler/icons-react'
import { Button } from '#/components/ui/button'

interface LessonVideoProps {
  title: string
  description: string
}

export function LessonVideo({ description }: LessonVideoProps) {
  return (
    <section className="overflow-hidden">
      {/* Video Container */}
      <div className="aspect-video relative group cursor-pointer overflow-hidden rounded-[32px] bg-black shadow-2xl">
        <img
          className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
          alt="Lesson cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCchFwPH9qDZ9EedKouwTytf2Vy5nesMNV5DYJTXdCjVrL3UtobGYnwBDOvKSqghy8wdnDUWvPPKvWI_M-ryvRzc1Uls8kE4W06UrNlFYPtq8t-5UAV6D2m8MycKVjuuJ7pcXLanuidLBRAbdS5sUqn1tA9WqXOdLvn_8NVjMJd6wjdIrMpIl2ASLiUHkx6Dn46YajIyKarVhbTQZA57SzgKe8-yM89VGpW6mORiM_30KORUaSXJJV4uiEK6oySUTD20f_fqziiv7E"
        />
        
        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-14 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
            <IconPlayerPlayFilled size={24} className="text-primary transition-colors group-hover:text-white" />
          </div>
        </div>

        {/* Progress Bar Overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/20">
          <div className="h-full bg-primary w-1/3 transition-all duration-500 shadow-[0_0_15px_rgba(var(--primary),0.5)]"></div>
        </div>
      </div>

      {/* Lesson Info */}
      <div className="py-8 px-2 space-y-4">
        <div className="flex flex-col sm:flex-row justify-end items-center gap-4">
          <div className="flex items-center gap-6 shrink-0">
            <button className="flex items-center gap-2 text-xs font-bold text-muted-foreground/60 hover:text-primary transition-all group">
              <IconDownload size={18} className="group-hover:scale-110 transition-transform" /> 
              <span>Tài liệu</span>
            </button>
            <button className="flex items-center gap-2 text-xs font-bold text-muted-foreground/60 hover:text-primary transition-all group">
              <IconBookmark size={18} className="group-hover:scale-110 transition-transform" /> 
              <span>Lưu lại</span>
            </button>
          </div>
        </div>
        <p className="text-muted-foreground/70 text-base leading-relaxed font-medium max-w-4xl">
          {description}
        </p>
      </div>
    </section>
  )
}
