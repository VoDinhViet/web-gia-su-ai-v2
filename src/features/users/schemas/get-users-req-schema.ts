import { z } from 'zod'

export const getUsersReqSchema = z
  .object({
    page: z.number().default(1),
    size: z.number().default(10),
    search: z.string().optional(),
    role: z.string().optional(),
    status: z.string().optional(),
  })
  .default({ page: 1, size: 10 })

export type GetUsersReq = z.infer<typeof getUsersReqSchema>
