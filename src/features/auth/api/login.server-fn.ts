import axios from 'axios'
import { createServerFn } from '@tanstack/react-start'

import axiosInstance from '#/lib/axios'
import { loginReqSchema } from '#/features/auth/schema/login-req-schema'
import { useAppSession } from '#/hooks/use-app-session'
import type { LoginRes } from '#/features/auth/types/auth.types'

function getAccessToken(response: LoginRes) {
  return response.accessToken ?? response.token ?? null
}

export const loginWithEmailPassword = createServerFn({ method: 'POST' })
  .inputValidator(loginReqSchema)
  .handler(async ({ data }) => {
    try {
      const response = await axiosInstance.post<LoginRes, LoginRes>(
        '/api/auth/login',
        data,
      )

      const accessToken = getAccessToken(response)
      if (accessToken) {
        const session = await useAppSession()
        await session.update({
          accessToken,
          refreshToken: response.refreshToken,
        })
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          throw new Error('Email hoặc mật khẩu không đúng. Vui lòng kiểm tra lại.')
        }
      }

      throw error
    }
  })
