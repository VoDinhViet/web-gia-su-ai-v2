export { loginWithEmailPassword } from '#/features/auth/server-fns/login.server-fn'
export { registerWithEmailPassword } from '#/features/auth/server-fns/register.server-fn'
export { sendOtp } from '#/features/auth/server-fns/send-otp.server-fn'
export { verifyOtp } from '#/features/auth/server-fns/verify-otp.server-fn'
export { getAuthSession } from '#/features/auth/server-fns/get-auth-session.server-fn'
export { getProfile } from '#/features/auth/server-fns/get-profile.server-fn'
export { logout } from '#/features/auth/server-fns/logout.server-fn'

export { LoginForm } from '#/features/auth/components/login-form'
export { RegisterForm } from '#/features/auth/components/register-form'
export { ForgotPasswordForm } from '#/features/auth/components/forgot-password-form'
export { OtpVerificationForm } from '#/features/auth/components/otp-verification-form'
export { ResetPasswordForm } from '#/features/auth/components/reset-password-form'

export type { LoginReq as LoginRequest } from '#/features/auth/schemas/login-req-schema'
export type { RegisterReq as RegisterRequest } from '#/features/auth/schemas/register-req-schema'
export type {
  OtpVerificationType,
  VerifyOtpReq as VerifyOtpRequest,
} from '#/features/auth/schemas/verify-otp-req-schema'
export type { SendOtpReq as SendOtpRequest } from '#/features/auth/schemas/send-otp-req-schema'
export type {
  LoginRes as LoginResponse,
  Profile,
  RegisterRes as RegisterResponse,
  SendOtpRes as SendOtpResponse,
  VerifyOtpRes as VerifyOtpResponse,
} from '#/features/auth/types/auth.types'
export { loginReqSchema } from '#/features/auth/schemas/login-req-schema'
export { registerReqSchema } from '#/features/auth/schemas/register-req-schema'
export { sendOtpReqSchema } from '#/features/auth/schemas/send-otp-req-schema'
export {
  otpVerificationTypeSchema,
  verifyOtpReqSchema,
} from '#/features/auth/schemas/verify-otp-req-schema'
