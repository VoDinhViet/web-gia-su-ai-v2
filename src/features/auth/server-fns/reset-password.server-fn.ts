import axios from 'axios'
import { createServerFn } from '@tanstack/react-start'

import { resetPasswordReqSchema } from '#/features/auth/schemas/reset-password-req-schema'
import type { ResetPasswordRes } from '#/features/auth/types/auth.types'
import axiosInstance from '#/lib/axios'

export const resetPassword = createServerFn({ method: 'POST' })
  .inputValidator(resetPasswordReqSchema)
  .handler(async ({ data }) => {
    try {
      const response = await axiosInstance.post<ResetPasswordRes>(
        `/api/v1/auth/reset-password`,
        data,
      )
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data.detail ?? 'Đổi mật khẩu thất bại. Vui lòng thử lại.',
        )
      }

      throw error
    }
  })
