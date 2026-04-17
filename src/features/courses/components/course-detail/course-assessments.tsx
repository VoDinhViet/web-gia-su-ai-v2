import {
  IconCheck,
  IconClock,
  IconLock,
  IconMessageCircle,
} from '@tabler/icons-react'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Card } from '#/components/ui/card'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
  ItemGroup,
} from '#/components/ui/item'
import { cn } from '#/lib/utils'

const ASSESSMENTS = [
  {
    title: '1.3. Trắc nghiệm: Tư duy hệ thống',
    meta: 'Hoàn thành lúc: 12/10/2023',
    status: 'completed',
    result: { score: '10/10', label: 'Đạt' },
    action: 'Xem chi tiết',
  },
  {
    title: '2.3. Bài tập: Tạo bảng màu Accessibility',
    meta: 'Đã chấm điểm: 15/10/2023',
    status: 'completed',
    result: { score: '7.0/10', label: 'Đạt' },
    action: 'Xem bài làm',
  },
  {
    title: '3.5. Bài tập: Thiết kế Grid System đa nền tảng',
    meta: 'Hạn chót: 20/10/2023 (Còn 2 ngày)',
    status: 'pending',
    result: { label: 'CHƯA BẮT ĐẦU' },
    action: 'Làm bài',
  },
  {
    title: '4.2. Trắc nghiệm: Quản lý Documentation',
    meta: 'Yêu cầu hoàn thành Chương 4',
    status: 'locked',
    result: { label: 'ĐANG KHÓA' },
    action: 'Chưa mở',
  },
]

export function CourseAssessments() {
  return (
    <div className="space-y-10 p-8">
      {/* Summary Stats */}
      <Card className="grid grid-cols-3 divide-x border-none bg-white p-8 shadow-none dark:bg-zinc-900">
        <div className="flex flex-col items-center justify-center space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/70">
            Điểm trung bình
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black text-blue-600">8.5</span>
            <span className="text-sm font-bold text-muted-foreground/40">
              /10
            </span>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/70">
            Xếp loại hiện tại
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xl font-black text-emerald-600">Đạt</span>
            <div className="flex size-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
              <IconCheck className="size-3 stroke-4" />
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/70">
            Tiến độ bài tập
          </span>
          <div className="flex flex-col items-center leading-none">
            <span className="text-2xl font-black text-foreground/90">3/5</span>
            <span className="mt-1 text-[9px] font-extrabold uppercase tracking-widest text-muted-foreground/60">
              BÀI KIỂM TRA
            </span>
          </div>
        </div>
      </Card>

      {/* Teacher Feedback */}
      <div className="relative overflow-hidden rounded-2xl bg-blue-50/50 p-6 dark:bg-blue-900/10">
        <div className="absolute left-0 top-0 h-full w-1.5 bg-blue-600" />
        <div className="flex items-start gap-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-500/20">
            <IconMessageCircle className="size-5.5" />
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-blue-700 dark:text-blue-400">
              Phản hồi của giảng viên
            </h4>
            <p className="text-[13px] font-medium leading-relaxed text-blue-900/70 dark:text-blue-300/60 italic">
              "Bài làm của bạn về phần Color Tokens rất xuất sắc. Bạn đã hiểu rất
              rõ về cách áp dụng Semantic Tokens. Tuy nhiên, ở phần Typography,
              hãy chú ý hơn về tỉ lệ Line-height cho Mobile để trải nghiệm đọc
              được tốt hơn nhé!"
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-black tracking-tight text-foreground/90">
          Danh sách bài đánh giá
        </h3>

        <ItemGroup className="gap-4">
          {ASSESSMENTS.map((assessment) => (
            <Item
              key={assessment.title}
              variant="outline"
              className={cn(
                'bg-white px-5 py-4 dark:bg-zinc-900 border-border/40 shadow-none transition-all hover:border-primary/20',
                assessment.status === 'locked' && 'opacity-60',
              )}
            >
              <ItemMedia variant="icon">
                {assessment.status === 'completed' ? (
                  <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                    <IconCheck className="size-5.5 stroke-3" />
                  </div>
                ) : assessment.status === 'pending' ? (
                  <div className="flex size-11 items-center justify-center rounded-xl bg-muted text-muted-foreground/60">
                    <IconClock className="size-5.5" />
                  </div>
                ) : (
                  <div className="flex size-11 items-center justify-center rounded-xl bg-muted text-muted-foreground/40">
                    <IconLock className="size-5.5" />
                  </div>
                )}
              </ItemMedia>

              <ItemContent className="ml-2 gap-1">
                <ItemTitle className="text-[15px] font-bold text-foreground/80">
                  {assessment.title}
                </ItemTitle>
                <ItemDescription
                  className={cn(
                    'text-xs font-semibold',
                    assessment.status === 'pending'
                      ? 'text-red-500/80'
                      : 'text-muted-foreground/50',
                  )}
                >
                  {assessment.meta}
                </ItemDescription>
              </ItemContent>

              <ItemActions className="gap-8">
                <div className="flex flex-col items-end gap-1 font-sans">
                  <span className="text-[9px] font-extrabold uppercase tracking-widest text-muted-foreground/40">
                    {assessment.status === 'completed' ? 'KẾT QUẢ' : 'TRẠNG THÁI'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {assessment.result.score && (
                      <span className="text-xs font-black text-emerald-600">
                        {assessment.result.score} -{' '}
                      </span>
                    )}
                    <Badge
                      variant="outline"
                      className={cn(
                        'border-none bg-transparent p-0 text-xs font-black',
                        assessment.status === 'completed'
                          ? 'text-emerald-600'
                          : assessment.status === 'pending'
                            ? 'text-muted-foreground/60'
                            : 'text-muted-foreground/40',
                      )}
                    >
                      {assessment.result.label}
                    </Badge>
                  </div>
                </div>

                <Button
                  variant={assessment.status === 'pending' ? 'default' : 'outline'}
                  size="sm"
                  disabled={assessment.status === 'locked'}
                  className={cn(
                    'h-9.5 min-w-28 rounded-xl px-6 text-xs font-bold leading-none',
                    assessment.status === 'completed' &&
                      'border-none bg-muted/40 text-blue-600 hover:bg-muted font-black',
                  )}
                >
                  {assessment.action}
                </Button>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </div>
    </div>
  )
}
