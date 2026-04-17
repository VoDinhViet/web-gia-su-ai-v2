import { ScrollArea } from '#/components/ui/scroll-area'
import { Card, CardContent } from '#/components/ui/card'
import { LessonVideo } from './lesson-detail/lesson-video'
import { LessonText } from './lesson-detail/lesson-text'
import { LessonSimulation } from './lesson-detail/lesson-simulation'
import { LessonExercise } from './lesson-detail/lesson-exercise'
import { LessonNavigation } from './lesson-detail/lesson-navigation'
import {
  IconClock,
  IconGridDots,
  IconLogout,
  IconMessageQuestion,
  IconChevronRight,
} from '@tabler/icons-react'
import { Progress as UIProgress } from '#/components/ui/progress'
import { Button } from '#/components/ui/button'
import { cn } from '#/lib/utils'

const LESSON_PARTS = [
  {
    type: 'video',
    breadcrumb: 'Giới thiệu',
    title: 'Lý thuyết 1: Typography trong Design System',
    description:
      'Tìm hiểu về cách thiết lập hệ thống font chữ đồng bộ, các khái niệm về Line-height, Letter-spacing và quy tắc tỷ lệ 1.25 (Major Third) trong thiết kế hiện đại.',
  },
  {
    type: 'text',
    breadcrumb: 'Lý thuyết',
    title: 'Lý thuyết 2: Màu sắc và Semantic Tokens',
    content: [
      'Semantic Tokens là cách chúng ta đặt tên cho mầu sắc dựa trên vai trò của chúng trong giao diện thay vì tên mã mầu HEX hay giá trị cụ thể.',
      'Việc áp dụng Semantic Tokens giúp giải quyết vấn đề quản lý đa chủ đề (Light/Dark Mode) một cách cực kỳ linh hoạt và hiệu quả.',
      'Trong phần này, chúng ta sẽ đi sâu vào các lớp Tokens từ Global (Base) đến Alias (Semantic) và cuối cùng là Component-specific (Specific Tokens).',
    ],
  },
  {
    type: 'simulation',
    breadcrumb: 'Mô phỏng',
    title: 'Mô phỏng: CSS Glassmorphism Card',
    description:
      'Khám phá cách tạo hiệu ứng kính mờ (Glassmorphism) hiện đại bằng CSS Backdrop-filter.',
    htmlCode: `<div class="glass-container">
  <div class="glass-card">
    <h2 style="font-size: 24px; font-weight: 900; margin-bottom: 12px;">Hiệu ứng Glassmorphism</h2>
    <p style="font-size: 14px; opacity: 0.8;">Đây là một thẻ mô phỏng với hiệu ứng kính mờ bằng CSS.</p>
  </div>
</div>`,
    cssCode: `.glass-container {
  width: 300px;
  height: 200px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 24px;
}
.glass-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 32px;
  color: white;
  text-align: center;
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
}`,
  },
  {
    type: 'exercise',
    breadcrumb: 'Bài tập',
    title: 'Kiểm tra kiến thức: Glassmorphism & Visual hierarchy',
    description: 'Nội dung ôn tập về tỷ lệ vàng và cấu trúc phân cấp thị giác.',
  },
]

interface LessonDetailPageProps {
  currentStep: number
  onStepChange: (step: number) => void
}

export function LessonDetailPage({ currentStep, onStepChange }: LessonDetailPageProps) {
  const part = LESSON_PARTS[currentStep]

  const handleNext = () => {
    if (currentStep < LESSON_PARTS.length - 1) {
      onStepChange(currentStep + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePrev = () => {
    if (currentStep > 0) {
      onStepChange(currentStep - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-transparent shadow-none">
      <ScrollArea className="flex-1 h-full scroll-smooth">
          <div className="mx-auto max-w-[1400px] w-full p-10 lg:p-14">
            <div className="flex flex-col lg:flex-row gap-12">
              {/* Content Column */}
              <div className="flex-1 space-y-12">
                {/* Content Header */}
                <header className="space-y-6">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-2 text-[11px] font-black text-muted-foreground/60 uppercase tracking-widest bg-muted/50 px-3 py-1.5 rounded-lg shrink-0">
                      <span>Chương trình</span>
                      <IconChevronRight size={10} />
                      <span>Module 3</span>
                      <IconChevronRight size={10} />
                      <span className="text-foreground">Đánh giá</span>
                    </div>

                    {part.type === 'exercise' && (
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 bg-[#ff6b6b]/10 text-[#ff6b6b] px-4 py-2 rounded-2xl">
                          <IconClock size={18} className="animate-pulse" />
                          <span className="text-sm font-black font-mono">
                            14:52
                          </span>
                        </div>
                        <div className="flex flex-col gap-1.5 min-w-[180px]">
                          <div className="flex justify-between text-[10px] font-black uppercase text-foreground/60 tracking-tight">
                            <span>Câu hỏi 4 / 10</span>
                            <span className="text-primary">Hoàn thành 40%</span>
                          </div>
                          <UIProgress
                            value={40}
                            className="h-1 bg-primary/10 border-none"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <h1 className="text-4xl font-black text-foreground tracking-tight leading-tight">
                      {part.title}
                    </h1>
                    <p className="text-lg font-medium text-muted-foreground/60 max-w-2xl leading-relaxed">
                      Nguyên tắc Bố cục Nâng cao và Hệ thống Lưới
                    </p>
                  </div>
                </header>

                <div className="space-y-12">
                  {part.type === 'video' && (
                    <LessonVideo
                      title={part.title}
                      description={part.description!}
                    />
                  )}

                  {part.type === 'text' && (
                    <LessonText title={part.title} content={part.content!} />
                  )}


                  {part.type === 'simulation' && (
                    <LessonSimulation
                      title={part.title}
                      description={part.description!}
                      htmlCode={(part as any).htmlCode}
                      cssCode={(part as any).cssCode}
                    />
                  )}

                  {part.type === 'exercise' ? (
                    <LessonExercise />
                  ) : (
                    <LessonNavigation
                      onNext={handleNext}
                      onPrev={handlePrev}
                      isFirst={currentStep === 0}
                      isLast={currentStep === LESSON_PARTS.length - 1}
                    />
                  )}
                </div>
              </div>

              {/* Right Sidebar - Assessment Info */}
              {part.type === 'exercise' && (
                <aside className="w-full lg:w-[320px] space-y-8 shrink-0">
                  {/* Question Grid */}
                  <Card className="rounded-[32px] border-none shadow-[0_8px_40px_-12px_rgba(0,0,0,0.05)] bg-white overflow-hidden">
                    <CardContent className="p-8 space-y-8">
                      <div className="flex items-center gap-3">
                        <IconGridDots size={20} className="text-primary" />
                        <h4 className="text-sm font-black text-foreground uppercase tracking-tight">
                          Danh sách câu hỏi
                        </h4>
                      </div>

                      <div className="grid grid-cols-5 gap-3">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                          <button
                            key={num}
                            className={cn(
                              'aspect-square rounded-xl text-xs font-black transition-all flex items-center justify-center border-2',
                              num < 4
                                ? 'bg-primary text-white border-primary'
                                : num === 4
                                  ? 'bg-white text-primary border-primary ring-4 ring-primary/5'
                                  : 'bg-muted/30 text-foreground/30 border-transparent hover:border-primary/20 hover:text-primary',
                            )}
                          >
                            {num}
                          </button>
                        ))}
                      </div>

                      <div className="flex flex-col gap-3 pt-6 border-t border-border/50">
                        <div className="flex items-center gap-3">
                          <div className="size-2 rounded-full bg-primary" />
                          <span className="text-[11px] font-bold text-foreground/60 uppercase tracking-tight">
                            Đã trả lời
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="size-2 rounded-full bg-muted border border-border" />
                          <span className="text-[11px] font-bold text-foreground/60 uppercase tracking-tight">
                            Chưa trả lời
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Submission Card */}
                  <Card className="rounded-[32px] border-none shadow-2xl shadow-primary/20 bg-primary text-white overflow-hidden relative group">
                    <CardContent className="p-8 space-y-6 relative z-10">
                      <div className="space-y-4">
                        <h3 className="text-xl font-black leading-tight">
                          Hoàn thành bài tập?
                        </h3>
                        <p className="text-[13px] font-medium opacity-70 leading-relaxed">
                          Vui lòng kiểm tra lại tất cả các câu trả lời trước khi
                          nhấn nút nộp bài. Bạn sẽ không thể sửa sau khi đã nộp.
                        </p>
                      </div>
                      <Button className="w-full bg-white text-primary py-7 rounded-2xl font-black shadow-xl hover:bg-white/90 transition-all active:scale-95 group-hover:shadow-white/20 h-auto">
                        NỘP BÀI
                        <IconLogout size={18} className="ml-2" />
                      </Button>
                    </CardContent>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-12 translate-x-12" />
                  </Card>

                  {/* Help Card */}
                  <Card className="rounded-[32px] border-none shadow-sm bg-muted/30">
                    <CardContent className="p-8 flex gap-4">
                      <div className="size-10 rounded-2xl bg-amber-500/10 flex items-center justify-center shrink-0">
                        <IconMessageQuestion
                          size={22}
                          className="text-amber-600"
                        />
                      </div>
                      <div className="space-y-3">
                        <h4 className="text-sm font-black text-foreground">
                          Gặp khó khăn?
                        </h4>
                        <p className="text-[12px] font-medium text-foreground/50 leading-relaxed">
                          Xem lại tài liệu về Nguyên tắc Bố cục trong phần bài
                          học 2.
                        </p>
                        <a
                          href="#"
                          className="text-[11px] font-black text-primary underline underline-offset-4 decoration-2 decoration-primary/20 hover:decoration-primary transition-all uppercase tracking-tight"
                        >
                          Xem tài liệu tham khảo
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </aside>
              )}
            </div>
          </div>
      </ScrollArea>
    </div>
  )
}
