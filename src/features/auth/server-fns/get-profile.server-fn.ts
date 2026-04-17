import axios from 'axios'
import { createServerFn } from '@tanstack/react-start'

import axiosInstance from '#/lib/axios'
import { useAppSession } from '#/hooks/use-app-session'
import type { Profile } from '#/features/auth/types/auth.types'

export const getProfile = createServerFn({ method: 'GET' }).handler(
  async (): Promise<Profile | null> => {
    const session = await useAppSession()
    const accessToken = session.data.accessToken

    if (!accessToken) {
      return null
    }

    try {
      const response = await axiosInstance.get<Profile>('/api/v1/users/me', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })

      return response.data
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        return null
      }

      return null
    }
  },
)
