import axios from 'axios'
import { redirect } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

import axiosInstance from '#/lib/axios'
import { useAppSession } from '#/hooks/use-app-session'
import type { Profile } from '#/features/auth/types/auth.types'

export const getProfile = createServerFn({ method: 'GET' }).handler(
  async (): Promise<Profile> => {
    const session = await useAppSession()
    const accessToken = session.data.accessToken

    if (!accessToken) {
      throw redirect({ to: '/login' })
    }

    try {
      return await axiosInstance.get<Profile, Profile>('/api/v1/users/me', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        throw redirect({ to: '/login' })
      }

      throw error
    }
  },
)
