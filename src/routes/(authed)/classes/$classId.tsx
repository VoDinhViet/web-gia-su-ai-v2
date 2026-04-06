import { createFileRoute } from '@tanstack/react-router'
import { ClassDetailPage } from '#/features/classes'

export const Route = createFileRoute('/(authed)/classes/$classId')({
  component: ClassDetailRoute,
})

function ClassDetailRoute() {
  return <ClassDetailPage />
}
