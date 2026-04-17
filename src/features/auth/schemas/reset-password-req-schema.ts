import { z } from 'zod'

export const resetPasswordReqSchema = z
  .object({
    reset_token: z.string().optional(),
    new_password: z
      .string()
      .min(8, 'Mật khẩu mới phải có ít nhất 8 ký tự.')
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/,
        'Mật khẩu phải bao gồm: chữ hoa, chữ thường, số và ký tự đặc biệt.',
      ),
    confirm_password: z.string().min(1, 'Vui lòng xác nhận mật khẩu.'),
  })
  .refine((data) => data.new_password === data.confirm_password, {
    message: 'Mật khẩu xác nhận không khớp.',
    path: ['confirm_password'],
  })

export type ResetPasswordReq = z.infer<typeof resetPasswordReqSchema>
