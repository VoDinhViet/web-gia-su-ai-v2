import { createServerFn } from '@tanstack/react-start'
import axios from 'axios'

import axiosInstance from '#/lib/axios'
import { useAppSession } from '#/hooks/use-app-session'
import { switchRoleReqSchema } from '#/features/users/schemas/switch-role-req-schema'

export const switchRole = createServerFn({ method: 'POST' })
  .inputValidator(switchRoleReqSchema)
  .handler(async ({ data: values }): Promise<{ message: string }> => {
    const session = await useAppSession()
    const accessToken = session.data.accessToken

    try {
      const response = await axiosInstance.patch<{ message: string }>(
        '/api/v1/users/switch-role', {},
        {
          params: {
            role: values.role,
          },
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      )

      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(error.response)
        throw new Error(
          error.response?.data.detail ?? 'Không thể chuyển đổi vai trò.'
        )
      }
      throw error
    }
  })
