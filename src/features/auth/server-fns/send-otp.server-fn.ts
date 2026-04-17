import axios from 'axios'
import { createServerFn } from '@tanstack/react-start'

import { sendOtpReqSchema } from '#/features/auth/schemas/send-otp-req-schema'
import type { SendOtpRes } from '#/features/auth/types/auth.types'
import axiosInstance from '#/lib/axios'

export const sendOtp = createServerFn({ method: 'POST' })
  .inputValidator(sendOtpReqSchema)
  .handler(async ({ data }) => {
    try {
      const response = await axiosInstance.post<SendOtpRes>(
        '/api/v1/auth/otps',
        data,
      )
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data.detail ?? 'Gửi OTP thất bại. Vui lòng thử lại.',
        )
      }

      throw error
    }
  })
