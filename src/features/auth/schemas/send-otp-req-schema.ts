import { z } from 'zod'

import { otpVerificationTypeSchema } from '#/features/auth/schemas/verify-otp-req-schema'

export const sendOtpReqSchema = z.object({
  email: z.string().trim().email('Vui lòng nhập email hợp lệ.'),
  type: otpVerificationTypeSchema,
})

export type SendOtpReq = z.infer<typeof sendOtpReqSchema>
