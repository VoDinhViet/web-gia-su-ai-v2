import { createFileRoute } from '@tanstack/react-router'
import { usersQueryOptions } from '#/features/users/server-fns/users-query-options'
import { UsersPage, UsersPageSkeleton } from '#/features/users'

export const Route = createFileRoute('/(authed)/users')({
  loader: ({ context: { queryClient } }) =>
    queryClient.ensureQueryData(usersQueryOptions()),
  component: UsersRoute,
  pendingComponent: UsersPageSkeleton,
})

function UsersRoute() {
  return <UsersPage />
}
