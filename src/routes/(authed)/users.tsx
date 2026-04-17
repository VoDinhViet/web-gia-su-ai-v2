import { createFileRoute } from '@tanstack/react-router'
import { usersQueryOptions } from '#/features/users/server-fns/users-query-options'
import { UsersPage, UsersPageSkeleton } from '#/features/users'

import { usersSearchSchema } from '#/features/users/schemas/users-search-schema'

export const Route = createFileRoute('/(authed)/users')({
  validateSearch: usersSearchSchema,
  loaderDeps: ({ search: { page, size, search, role, status } }) => ({ page, size, search, role, status }),
  loader: ({ context: { queryClient }, deps }) =>
    queryClient.ensureQueryData(usersQueryOptions(deps)),
  component: UsersRoute,
  pendingComponent: UsersPageSkeleton,
})

function UsersRoute() {
  return <UsersPage />
}
