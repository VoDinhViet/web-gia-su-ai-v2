import { createServerFn } from '@tanstack/react-start'
import axios from 'axios'

import axiosInstance from '#/lib/axios'
import { useAppSession } from '#/hooks/use-app-session'
import { createClassReqSchema } from '#/features/classes/schemas/create-class-req-schema'

export const createClass = createServerFn({ method: 'POST' })
  .inputValidator(createClassReqSchema)
  .handler(async ({ data: body }) => {
    const session = await useAppSession()
    const accessToken = session.data.accessToken

    try {
      const response = await axiosInstance.post('/api/v1/classes/', body, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })

      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          error.response?.data.detail ??
          'Không thể tạo lớp học.'
        )
      }
      throw error
    }
  })
