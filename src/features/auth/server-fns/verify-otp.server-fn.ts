import axios from 'axios'
import { createServerFn } from '@tanstack/react-start'

import { verifyOtpReqSchema } from '#/features/auth/schemas/verify-otp-req-schema'
import type { VerifyOtpRes } from '#/features/auth/types/auth.types'
import axiosInstance from '#/lib/axios'

export const verifyOtp = createServerFn({ method: 'POST' })
  .inputValidator(verifyOtpReqSchema)
  .handler(async ({ data }) => {
    try {
      return await axiosInstance.post<VerifyOtpRes, VerifyOtpRes>(
        'https://be.troly.hanei.edu.vn/api/v1/auth/otps/verify',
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
