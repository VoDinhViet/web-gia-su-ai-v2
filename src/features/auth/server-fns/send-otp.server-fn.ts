import axios from 'axios'
import { createServerFn } from '@tanstack/react-start'

import { sendOtpReqSchema } from '#/features/auth/schemas/send-otp-req-schema'
import type { SendOtpRes } from '#/features/auth/types/auth.types'
import axiosInstance from '#/lib/axios'

export const sendOtp = createServerFn({ method: 'POST' })
  .inputValidator(sendOtpReqSchema)
  .handler(async ({ data }) => {
    try {
      return await axiosInstance.post<SendOtpRes, SendOtpRes>(
        '/api/v1/auth/otps',
        data,
      )
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message =
          typeof error.response?.data === 'object' &&
          error.response?.data !== null &&
          'message' in error.response.data
            ? String(error.response.data.message)
            : null

        if (message) {
          throw new Error(message)
        }
      }

      throw error
    }
  })
