import { IconSearchOff } from '@tabler/icons-react'

export function ClassesEmptyState() {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-24 text-center animate-in fade-in zoom-in-95 duration-500">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted/50 mb-6 ring-8 ring-muted/20">
        <IconSearchOff className="h-10 w-10 text-muted-foreground/40" />
      </div>
      <h3 className="text-xl font-bold tracking-tight text-foreground mb-2">
        Không tìm thấy lớp học phù hợp
      </h3>
      <p className="text-sm text-muted-foreground max-w-[320px] mx-auto">
        Chúng tôi không tìm thấy lớp học nào khớp với các tiêu chí lọc hiện tại. Thử thay đổi từ khóa hoặc bộ lọc khác.
      </p>
    </div>
  )
}
