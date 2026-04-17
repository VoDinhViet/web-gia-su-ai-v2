import { z } from 'zod'

const passwordSchema = z
  .string()
  .min(8, 'Mật khẩu phải có ít nhất 8 ký tự.')
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/,
    'Mật khẩu phải bao gồm: chữ hoa, chữ thường, số và ký tự đặc biệt.',
  )

export const registerReqSchema = z
  .object({
    full_name: z.string().trim().min(2, 'Họ và tên phải có ít nhất 2 ký tự.'),
    username: z
      .string()
      .trim()
      .min(3, 'Tên đăng nhập phải có ít nhất 3 ký tự.'),
    email: z.string().trim().email('Vui lòng nhập email hợp lệ.'),
    password: passwordSchema,
    confirm_password: z.string().min(8, 'Vui lòng xác nhận mật khẩu.'),
  })
  .refine((data) => data.password === data.confirm_password, {
    path: ['confirm_password'],
    message: 'Mật khẩu xác nhận không khớp.',
  })

export type RegisterReq = z.infer<typeof registerReqSchema>
