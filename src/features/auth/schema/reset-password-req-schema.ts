import { z } from 'zod'

export const resetPasswordReqSchema = z
  .object({
    reset_token: z.string().min(1, 'Vui lòng cung cấp token đặt lại mật khẩu.'),
    new_password: z.string().min(8, 'Mật khẩu mới phải có ít nhất 8 ký tự.'),
    confirm_password: z.string().min(1, 'Vui lòng xác nhận mật khẩu.'),
  })
  .refine((data) => data.new_password === data.confirm_password, {
    message: 'Mật khẩu xác nhận không khớp.',
    path: ['confirm_password'],
  })

export type ResetPasswordReq = z.infer<typeof resetPasswordReqSchema>
