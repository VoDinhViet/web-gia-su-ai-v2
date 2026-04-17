import { createServerFn } from '@tanstack/react-start'
import axios from 'axios'

import axiosInstance from '#/lib/axios'
import { useAppSession } from '#/hooks/use-app-session'
import type { UsersPaginatedResponse } from '#/features/users/types/user.types'

import { getUsersReqSchema } from '#/features/users/schemas/get-users-req-schema'

export const getUsers = createServerFn({ method: 'GET' })
  .inputValidator(getUsersReqSchema)
  .handler(async ({ data: params }): Promise<UsersPaginatedResponse> => {
    const session = await useAppSession()
    const accessToken = session.data.accessToken
    console.log('Admin Access Token:', accessToken)

    try {
      const response = await axiosInstance.get<UsersPaginatedResponse>('/api/v1/admin/users', {
        params: params,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })

      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data.detail ??
          'Không thể lấy danh sách người dùng.'
        )
      }
      throw error
    }
  })
