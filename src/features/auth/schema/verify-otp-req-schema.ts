import { z } from 'zod'

export const otpVerificationTypeSchema = z.enum([
  'REGISTRATION',
  'RESET_PASSWORD',
])

export const verifyOtpReqSchema = z.object({
  email: z.string().trim().email('Vui lòng nhập email hợp lệ.'),
  otp: z.string().regex(/^\d{6}$/, 'OTP phải gồm đúng 6 chữ số.'),
  type: otpVerificationTypeSchema,
})

export type VerifyOtpReq = z.infer<typeof verifyOtpReqSchema>
export type OtpVerificationType = z.infer<typeof otpVerificationTypeSchema>
