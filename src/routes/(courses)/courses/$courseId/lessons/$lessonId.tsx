import * as React from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { LessonDetailPage } from '#/features/courses/components/lesson-detail-page'
import { LessonSyllabus } from '#/features/courses/components/lesson-detail/lesson-syllabus'
import { SidebarInset, SidebarProvider } from '#/components/ui/sidebar'

export const Route = createFileRoute(
  '/(courses)/courses/$courseId/lessons/$lessonId',
)({
  component: LessonPage,
})

function LessonPage() {
  const [currentStep, setCurrentStep] = React.useState(0)

  return (
    <SidebarProvider
      style={
        {
          '--sidebar-width': '20rem',
        } as React.CSSProperties
      }
    >
      <LessonSyllabus 
        currentStep={currentStep} 
        onStepChange={setCurrentStep} 
      />
      <SidebarInset className="flex-1 min-w-0 bg-slate-50/50 shadow-none">
        <LessonDetailPage 
          currentStep={currentStep} 
          onStepChange={setCurrentStep} 
        />
      </SidebarInset>
    </SidebarProvider>
  )
}
