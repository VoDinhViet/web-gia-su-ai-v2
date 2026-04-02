import { z } from 'zod'

export const loginReqSchema = z.object({
  email: z.string().trim().email('Vui lòng nhập email hợp lệ.'),
  password: z.string().min(6, 'Mật khẩu phải có ít nhất 6 ký tự.'),
})

export type LoginReq = z.infer<typeof loginReqSchema>
