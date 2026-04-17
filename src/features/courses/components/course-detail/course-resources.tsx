import {
  IconCode,
  IconDownload,
  IconFileDescription,
  IconFileText,
  IconBox,
  IconPresentation,
} from '@tabler/icons-react'

import { Button } from '#/components/ui/button'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
  ItemGroup,
} from '#/components/ui/item'

const RESOURCE_CATEGORIES = [
  {
    title: 'Tài liệu PDF & Hướng dẫn',
    icon: IconFileDescription,
    color: 'text-blue-600',
    items: [
      {
        name: 'Cẩm nang xây dựng Design System 2024',
        meta: 'PDF • 12.4 MB',
        icon: IconFileText,
        iconColor: 'bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400',
      },
      {
        name: 'Nguyên tắc Typography trong UI Design',
        meta: 'PDF • 5.8 MB',
        icon: IconFileText,
        iconColor: 'bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400',
      },
    ],
  },
  {
    title: 'Bài giảng & Slides',
    icon: IconPresentation,
    color: 'text-orange-600',
    items: [
      {
        name: 'Slide Chương 1: Tư duy hệ thống',
        meta: 'PPTX • 18.2 MB',
        icon: IconPresentation,
        iconColor:
          'bg-orange-50 text-orange-600 dark:bg-orange-950/30 dark:text-orange-400',
      },
      {
        name: 'Slide Chương 2: Màu sắc & Tokens',
        meta: 'PPTX • 22.1 MB',
        icon: IconPresentation,
        iconColor:
          'bg-orange-50 text-orange-600 dark:bg-orange-950/30 dark:text-orange-400',
      },
    ],
  },
  {
    title: 'Mã nguồn & Assets',
    icon: IconCode,
    color: 'text-indigo-600',
    items: [
      {
        name: 'Tailwind Configuration Boilerplate',
        meta: 'ZIP • 1.2 MB',
        icon: IconCode,
        iconColor:
          'bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400',
      },
      {
        name: 'React Component Starter Kit',
        meta: 'ZIP • 4.5 MB',
        icon: IconBox,
        iconColor:
          'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400',
      },
    ],
  },
]

export function CourseResources() {
  return (
    <div className="space-y-10 p-8">
      {RESOURCE_CATEGORIES.map((category) => (
        <div key={category.title} className="space-y-4">
          <div className="flex items-center gap-2.5">
            <category.icon className={`size-5 ${category.color}`} />
            <h3 className="text-base font-bold tracking-tight text-foreground/90">
              {category.title}
            </h3>
          </div>

          <ItemGroup className="gap-3">
            {category.items.map((item) => (
              <Item
                key={item.name}
                variant="outline"
                className="bg-white dark:bg-zinc-900 border-border/40 shadow-none transition-all hover:border-primary/30"
              >
                <ItemMedia variant="icon" className={`size-11 rounded-lg ${item.iconColor}`}>
                  <item.icon className="size-5.5" />
                </ItemMedia>
                <ItemContent className="gap-0.5 ml-1">
                  <ItemTitle className="text-sm font-bold text-foreground/80">
                    {item.name}
                  </ItemTitle>
                  <ItemDescription className="text-xs font-semibold text-muted-foreground/60">
                    {item.meta}
                  </ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8.5 gap-2 px-3.5 text-xs font-bold bg-muted/60 hover:bg-muted border-none"
                  >
                    <IconDownload className="size-3.5" />
                    Tải xuống
                  </Button>
                </ItemActions>
              </Item>
            ))}
          </ItemGroup>
        </div>
      ))}
    </div>
  )
}
