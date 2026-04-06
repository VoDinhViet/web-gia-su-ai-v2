import { z } from 'zod'

export const createClassReqSchema = z.object({
  name: z.string().trim().min(1, 'Vui lòng nhập tên lớp học'),
  description: z.string().trim().max(500, 'Mô tả tối đa 500 ký tự'),
  status: z.enum(['draft', 'open', 'ongoing']),
  capacity: z
    .number()
    .int('Sĩ số phải là số nguyên')
    .min(1, 'Sĩ số tối thiểu là 1')
    .max(200, 'Sĩ số tối đa là 200'),
})
