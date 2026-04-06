import axios from 'axios'
import { createServerFn } from '@tanstack/react-start'

import { registerReqSchema } from '#/features/auth/schemas/register-req-schema'
import type { RegisterRes } from '#/features/auth/types/auth.types'
import axiosInstance from '#/lib/axios'

export const registerWithEmailPassword = createServerFn({ method: 'POST' })
  .inputValidator(registerReqSchema)
  .handler(async ({ data }) => {
    try {
      return await axiosInstance.post<RegisterRes, RegisterRes>(
        '/api/v1/auth/register',
        data,
      )
    } catch (error) {
      console.log(error)
      if (axios.isAxiosError(error)) {
        console.log(error.response?.data)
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
