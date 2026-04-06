import axios from 'axios'
import { createServerFn } from '@tanstack/react-start'

import { resetPasswordReqSchema } from '#/features/auth/schemas/reset-password-req-schema'
import type { ResetPasswordRes } from '#/features/auth/types/auth.types'
import axiosInstance from '#/lib/axios'

export const resetPassword = createServerFn({ method: 'POST' })
  .inputValidator(resetPasswordReqSchema)
  .handler(async ({ data }) => {
    try {
      const response = await axiosInstance.post<ResetPasswordRes, ResetPasswordRes>(
        `/api/v1/auth/reset-password`,
        data,
      )
      return response
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(error.response?.data)
        const message =
          typeof error.response?.data === 'object' &&
          error.response?.data !== null &&
          'message' in error.response.data
            ? String(error.response.data.message)
            : 'Đổi mật khẩu thất bại. Vui lòng thử lại.'

        throw new Error(message)
      }

      throw error
    }
  })
