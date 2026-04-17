import { IconCheck } from '@tabler/icons-react'

import { Tabs, TabsList, TabsTrigger, TabsContent } from '#/components/ui/tabs'
import { CourseResources } from './course-resources'
import { CourseAssessments } from './course-assessments'

const TABS = ['Giới thiệu', 'Nội dung', 'Tài liệu', 'Đánh giá']

export function CourseDescription() {
  return (
    <section className="space-y-6">
      <Tabs defaultValue={TABS[0]}>
        <TabsList
          variant="line"
          className="h-auto w-full justify-start gap-10 border-b px-10 pb-0 *:data-[slot=tabs-trigger]:after:bg-primary"
        >
          {TABS.map((tab) => (
            <TabsTrigger
              key={tab}
              value={tab}
              className="data-[state=active]:text-primary data-[state=active]:font-extrabold font-bold"
            >
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="Giới thiệu">
          <div className="rounded-[32px] bg-muted/30 p-10">
            <h2 className="mb-4 text-2xl font-black tracking-tight">
              Mô tả khóa học
            </h2>
            <p className="mb-8 font-medium leading-relaxed text-muted-foreground">
              Khóa học này được thiết kế để giúp bạn nắm vững nghệ thuật xây dựng
              Design System từ con số 0. Chúng ta sẽ không chỉ học về cách tạo ra
              các component đẹp mắt, mà còn đi sâu vào tư duy hệ thống, cách
              quản lý tokens, và quy trình bàn giao cho lập trình viên một cách
              tối ưu nhất.
            </p>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {[
                'Xây dựng UI Kit hoàn chỉnh trên Figma',
                'Quản lý Typography và Color Tokens chuyên sâu',
                'Thiết kế hệ thống Component linh hoạt',
                'Quy trình Documentation và Hand-off hiệu quả',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <IconCheck className="size-4" />
                  </div>
                  <span className="text-sm font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>


        <TabsContent value="Tài liệu" className="rounded-[32px] bg-muted/20">
          <CourseResources />
        </TabsContent>

        <TabsContent value="Đánh giá" className="rounded-[32px] bg-muted/20">
          <CourseAssessments />
        </TabsContent>
      </Tabs>
    </section>
  )
}
