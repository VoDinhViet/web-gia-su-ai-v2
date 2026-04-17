import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(courses)/courses/$courseId')({
  component: CourseDetailLayout,
})

function CourseDetailLayout() {
  return <Outlet />
}
