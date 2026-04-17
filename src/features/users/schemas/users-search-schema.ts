import { z } from 'zod'

export const usersSearchSchema = z.object({
  page: z.number().catch(1),
  size: z.number().catch(10),
  search: z.string().optional(),
  role: z.string().optional(),
  status: z.string().optional(),
})

export type UsersSearch = z.infer<typeof usersSearchSchema>
