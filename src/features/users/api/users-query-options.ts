import { queryOptions } from '@tanstack/react-query'
import { getUsers } from '#/features/users/api/get-users.server-fn'
import type { User } from '#/features/users/types/user.types'

export function usersQueryOptions() {
  return queryOptions<User[]>({
    queryKey: ['users'],
    queryFn: () => getUsers(),
  })
}
