import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(authed)/courses')({
  component: CoursesLayout,
})

function CoursesLayout() {
  return <Outlet />
}
