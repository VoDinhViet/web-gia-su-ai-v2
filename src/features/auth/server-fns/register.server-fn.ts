import axios from 'axios'
import { createServerFn } from '@tanstack/react-start'

import { registerReqSchema } from '#/features/auth/schemas/register-req-schema'
import type { RegisterRes } from '#/features/auth/types/auth.types'
import axiosInstance from '#/lib/axios'

export const registerWithEmailPassword = createServerFn({ method: 'POST' })
  .inputValidator(registerReqSchema)
  .handler(async ({ data }) => {
    try {
      const response = await axiosInstance.post<RegisterRes>(
        '/api/v1/auth/register',
        data,
      )
      return response.data
    } catch (error) {
      console.log(error)
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data.detail ??
          'Đăng ký thất bại. Vui lòng thử lại.',
        )
      }

      throw error
    }
  })
