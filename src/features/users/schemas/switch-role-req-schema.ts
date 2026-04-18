import { z } from 'zod'
import { UserRole } from '../types/user.types'

export const switchRoleReqSchema = z.object({
  role: z.enum([UserRole.STUDENT, UserRole.TEACHER]),
})

export type SwitchRoleReq = z.infer<typeof switchRoleReqSchema>
