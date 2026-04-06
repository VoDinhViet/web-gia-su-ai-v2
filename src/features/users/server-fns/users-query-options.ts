import { queryOptions } from '@tanstack/react-query'

import { getUsers } from '#/features/users/server-fns/get-users.server-fn'
import type { User } from '#/features/users/types/user.types'
import type { PaginatedResponse } from '#/lib/api.types'

export function usersQueryOptions() {
  return queryOptions<PaginatedResponse<User>>({
    queryKey: ['users'],
    queryFn: () => getUsers(),
  })
}
