import axios from 'axios'
import { createServerFn } from '@tanstack/react-start'

import { verifyOtpReqSchema } from '#/features/auth/schemas/verify-otp-req-schema'
import type { VerifyOtpRes } from '#/features/auth/types/auth.types'
import axiosInstance from '#/lib/axios'

export const verifyOtp = createServerFn({ method: 'POST' })
  .inputValidator(verifyOtpReqSchema)
  .handler(async ({ data }) => {
    try {
      const response = await axiosInstance.post<VerifyOtpRes>(
        '/api/v1/auth/otps/verify',
        data,
      )
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data.detail ?? 'Xác thực OTP thất bại. Vui lòng thử lại.',
        )
      }

      throw error
    }
  })
