import { 
  Breadcrumb, 
  BreadcrumbList, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from '#/components/ui/breadcrumb'

interface LessonBreadcrumbProps {
  currentPart: string
}

export function LessonBreadcrumb({ currentPart }: LessonBreadcrumbProps) {
  return (
    <Breadcrumb className="mb-8">
      <BreadcrumbList className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/40">
        <BreadcrumbItem>
          <BreadcrumbLink href="#" className="hover:text-foreground">Khóa học</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="opacity-30" />
        <BreadcrumbItem>
          <BreadcrumbLink href="#" className="text-muted-foreground/60 hover:text-foreground">Chương 2: Typography & Màu sắc</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="opacity-40" />
        <BreadcrumbItem>
          <BreadcrumbPage className="text-primary font-black">{currentPart}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
