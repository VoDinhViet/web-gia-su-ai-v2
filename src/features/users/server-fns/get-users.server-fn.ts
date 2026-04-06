import { createServerFn } from '@tanstack/react-start'

import { usersMock } from '#/features/users/utils/users.mock'
import type { User } from '#/features/users/types/user.types'
import type { PaginatedResponse } from '#/lib/api.types'

export const getUsers = createServerFn({ method: 'GET' }).handler(
  async (): Promise<PaginatedResponse<User>> => {
    return {
      data: usersMock,
      pagination: {
        limit: usersMock.length,
        currentPage: 1,
        nextPage: null,
        previousPage: null,
        totalRecords: usersMock.length,
        totalPages: 1,
      },
    }
  },
)
