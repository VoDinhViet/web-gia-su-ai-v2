import { createFileRoute } from '@tanstack/react-router'
import MyCoursesPage from '#/features/courses/components/my-courses-page'

export const Route = createFileRoute('/(authed)/courses/')({
  component: MyCoursesPage,
})
