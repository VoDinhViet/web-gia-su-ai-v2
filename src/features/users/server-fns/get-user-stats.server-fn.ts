import { createServerFn } from '@tanstack/react-start'
import axios from 'axios'

import axiosInstance from '#/lib/axios'
import { useAppSession } from '#/hooks/use-app-session'
import type { UserStats } from '#/features/users/types/user.types'

export const getUserStats = createServerFn({ method: 'GET' })
  .handler(async (): Promise<UserStats> => {
    const session = await useAppSession()
    const accessToken = session.data.accessToken

    try {
      const response = await axiosInstance.get<UserStats>('/api/v1/admin/dashboard', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })

      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data.detail ??
          'Không thể lấy dữ liệu thống kê.'
        )
      }
      throw error
    }
  })
