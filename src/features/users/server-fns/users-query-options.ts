import { queryOptions } from '@tanstack/react-query'

import { getUsers } from '#/features/users/server-fns/get-users.server-fn'
import { getUserStats } from '#/features/users/server-fns/get-user-stats.server-fn'
import type { UsersPaginatedResponse, UserStats } from '#/features/users/types/user.types'
import type { GetUsersReq } from '#/features/users/schemas/get-users-req-schema'

export function usersQueryOptions(params?: GetUsersReq) {
  return queryOptions<UsersPaginatedResponse>({
    queryKey: ['users', params],
    queryFn: () => getUsers({ data: params }),
  })
}

export function userStatsQueryOptions() {
  return queryOptions<UserStats>({
    queryKey: ['user-stats'],
    queryFn: () => getUserStats(),
  })
}
