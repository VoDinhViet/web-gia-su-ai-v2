import axios from 'axios'
import { createServerFn } from '@tanstack/react-start'

import axiosInstance from '#/lib/axios'
import { useAppSession } from '#/hooks/use-app-session'
import type { Profile } from '#/features/auth/types/auth.types'

function buildFallbackProfile({
  userId,
  email,
}: {
  userId?: string
  email?: string
}): Profile {
  const resolvedEmail = email ?? 'demo.user@hanei.edu.vn'
  const resolvedUserId = userId ?? 'demo-user-id'
  const username = resolvedEmail.split('@')[0] || 'demo.user'
  const fullName = username
    .split(/[._-]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')

  return {
    avatar_url: null,
    bio: 'Temporary fallback profile while API /users/me is unavailable.',
    created_at: null,
    email: resolvedEmail,
    email_verified: true,
    full_name: fullName || 'Musharof Chowdhur',
    is_verify: true,
    last_login: null,
    preferences: {
      language: 'vi',
      theme: 'light',
    },
    role: 'user',
    status: 'active',
    update_at: null,
    user_id: resolvedUserId,
    username,
  }
}

export const getProfile = createServerFn({ method: 'GET' }).handler(
  async (): Promise<Profile> => {
    const session = await useAppSession()
    const accessToken = session.data.accessToken

    if (!accessToken) {
      return buildFallbackProfile({
        userId: session.data.userId,
        email: session.data.email,
      })
    }

    try {
      return await axiosInstance.get<Profile, Profile>('/api/v1/users/me', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        return buildFallbackProfile({
          userId: session.data.userId,
          email: session.data.email,
        })
      }

      return buildFallbackProfile({
        userId: session.data.userId,
        email: session.data.email,
      })
    }
  },
)
