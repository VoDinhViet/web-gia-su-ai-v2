export { loginWithEmailPassword } from '#/features/auth/api/login.server-fn'

export { LoginForm } from '#/features/auth/ui/login-form'
export { RegisterForm } from '#/features/auth/ui/register-form'
export { ForgotPasswordForm } from '#/features/auth/ui/forgot-password-form'
export { OtpVerificationForm } from '#/features/auth/ui/otp-verification-form'
export { ResetPasswordForm } from '#/features/auth/ui/reset-password-form'

export type {
  LoginReq as LoginRequest,
} from '#/features/auth/schema/login-req-schema'
export type { LoginRes as LoginResponse } from '#/features/auth/types/auth.types'
export { loginReqSchema } from '#/features/auth/schema/login-req-schema'
