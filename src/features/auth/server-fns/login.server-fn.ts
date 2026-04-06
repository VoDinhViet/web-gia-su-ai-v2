import axios from 'axios'
import { createServerFn } from '@tanstack/react-start'

import axiosInstance from '#/lib/axios'
import { loginReqSchema } from '#/features/auth/schemas/login-req-schema'
import { useAppSession } from '#/hooks/use-app-session'
import type { LoginRes } from '#/features/auth/types/auth.types'
import { redirect } from '@tanstack/react-router'

function getAccessToken(response: LoginRes) {
  return response.access_token ?? null
}

export const loginWithEmailPassword = createServerFn({ method: 'POST' })
  .inputValidator(loginReqSchema)
  .handler(async ({ data }) => {
    try {
      const response = await axiosInstance.post<LoginRes, LoginRes>(
        '/api/v1/auth/login',
        data,
      )
      console.log(response)

      const accessToken = getAccessToken(response)
      if (accessToken) {
        const session = await useAppSession()
        await session.update({
          accessToken,
          refreshToken: response.refresh_token,
        })
      }

    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(error)
        throw new Error(
          'Email hoặc mật khẩu không đúng. Vui lòng kiểm tra lại.',
        )
      }

      throw error
    }

    // chuyển trang /users
    throw redirect({ to: '/users' })
  })
