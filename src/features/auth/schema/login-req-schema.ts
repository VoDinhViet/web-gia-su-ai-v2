import { z } from 'zod'

export const loginReqSchema = z.object({
  username_or_email: z
    .string()
    .trim()
    .min(1, 'Vui lòng nhập email hoặc tên đăng nhập.'),
  password: z.string().min(8, 'Mật khẩu phải có ít nhất 8 ký tự.'),
})

export type LoginReq = z.infer<typeof loginReqSchema>
