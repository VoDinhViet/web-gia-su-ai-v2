import { createFileRoute } from '@tanstack/react-router'

import { CourseDetailPage } from '#/features/courses/components/course-detail-page'

export const Route = createFileRoute('/(courses)/courses/$courseId/')({
  component: CourseDetailPage,
})
