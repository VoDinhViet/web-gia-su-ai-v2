import { Link, useParams } from '@tanstack/react-router'
import {
  IconChevronRight,
  IconDownload,
  IconExternalLink,
  IconFileDescription,
  IconFolderOpen,
} from '@tabler/icons-react'

import { Button } from '#/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '#/components/ui/card'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from '#/components/ui/item'
import { Progress } from '#/components/ui/progress'

export function CourseSidebar() {
  const { courseId } = useParams({ from: '/(courses)/courses/$courseId' })

  return (
    <div className="lg:col-span-4">
      <div className="sticky top-24 space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-end justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Tiến độ của bạn
              </span>
              <span className="text-2xl font-bold text-primary">35%</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Progress value={35} />
              <p className="text-xs text-muted-foreground">
                Đã hoàn thành 15/42 bài học
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Button size="lg" className="w-full" asChild>
                <Link
                  to="/courses/$courseId/lessons/$lessonId"
                  params={{ courseId, lessonId: '1' }}
                >
                  Tiếp tục học tập
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="w-full">
                Chứng chỉ (Đang khóa)
              </Button>
            </div>
          </CardContent>
          <CardFooter className="flex-col items-start gap-6 border-t pt-6">
            <div className="w-full space-y-4">
              <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                <IconFolderOpen className="size-4" />
                Tài liệu học tập
              </h4>
              <div className="space-y-1">
                {[
                  {
                    name: 'Design_System_Guide.pdf',
                    size: 'PDF • 2.4MB',
                    icon: IconFileDescription,
                  },
                  {
                    name: 'Figma_Community_Template',
                    size: 'Figma Link',
                    icon: IconExternalLink,
                  },
                  {
                    name: 'Asset_Icons_v2.zip',
                    size: 'ZIP • 15.6MB',
                    icon: IconDownload,
                  },
                ].map((file) => (
                  <Item
                    key={file.name}
                    variant="default"
                    size="sm"
                    className="h-auto w-full border-none px-2 font-normal transition-colors hover:bg-muted/50"
                  >
                    <ItemMedia
                      variant="icon"
                      className="size-9 rounded bg-muted/60"
                    >
                      <file.icon className="size-4 text-muted-foreground" />
                    </ItemMedia>
                    <ItemContent className="gap-0">
                      <ItemTitle className="max-w-[150px] truncate text-sm font-semibold">
                        {file.name}
                      </ItemTitle>
                      <ItemDescription className="text-[10px] font-medium text-muted-foreground">
                        {file.size}
                      </ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <IconDownload className="size-4 shrink-0 text-muted-foreground opacity-40" />
                    </ItemActions>
                  </Item>
                ))}
              </div>
            </div>

            <div className="w-full space-y-4 border-t pt-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Giảng viên
              </h4>
              <div className="flex items-center gap-4">
                <div className="size-12 rounded bg-muted" />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-foreground">Lê Minh Trí</p>
                  <p className="text-xs text-muted-foreground">
                    Senior Designer @ Google
                  </p>
                </div>
              </div>
              <p className="text-xs italic leading-relaxed text-muted-foreground">
                "Chia sẻ kiến thức là cách tốt nhất để củng cố kỹ năng của chính
                mình."
              </p>
              <Button
                variant="link"
                className="h-auto p-0 font-semibold"
                size="sm"
              >
                Xem hồ sơ đầy đủ <IconChevronRight className="ml-1 size-4" />
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
