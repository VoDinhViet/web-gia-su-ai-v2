import { createServerFn } from '@tanstack/react-start'
import { usersMock } from '#/features/users/model/users.mock'
import type { User } from '#/features/users/types/user.types'

export const getUsers = createServerFn({ method: 'GET' }).handler(
  async (): Promise<User[]> => {
    return usersMock
  },
)
