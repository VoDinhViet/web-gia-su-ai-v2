export { loginWithEmailPassword } from '#/features/auth/api/login.server-fn'
export { registerWithEmailPassword } from '#/features/auth/api/register.server-fn'
export { sendOtp } from '#/features/auth/api/send-otp.server-fn'
export { verifyOtp } from '#/features/auth/api/verify-otp.server-fn'
export { getAuthSession } from '#/features/auth/api/get-auth-session.server-fn'
export { getProfile } from '#/features/auth/api/get-profile.server-fn'
export { logout } from '#/features/auth/api/logout.server-fn'

export { LoginForm } from '#/features/auth/ui/login-form'
export { RegisterForm } from '#/features/auth/ui/register-form'
export { ForgotPasswordForm } from '#/features/auth/ui/forgot-password-form'
export { OtpVerificationForm } from '#/features/auth/ui/otp-verification-form'
export { ResetPasswordForm } from '#/features/auth/ui/reset-password-form'

export type {
  LoginReq as LoginRequest,
} from '#/features/auth/schema/login-req-schema'
export type {
  RegisterReq as RegisterRequest,
} from '#/features/auth/schema/register-req-schema'
export type {
  OtpVerificationType,
  VerifyOtpReq as VerifyOtpRequest,
} from '#/features/auth/schema/verify-otp-req-schema'
export type {
  SendOtpReq as SendOtpRequest,
} from '#/features/auth/schema/send-otp-req-schema'
export type {
  LoginRes as LoginResponse,
  Profile,
  RegisterRes as RegisterResponse,
  SendOtpRes as SendOtpResponse,
  VerifyOtpRes as VerifyOtpResponse,
} from '#/features/auth/types/auth.types'
export { loginReqSchema } from '#/features/auth/schema/login-req-schema'
export { registerReqSchema } from '#/features/auth/schema/register-req-schema'
export { sendOtpReqSchema } from '#/features/auth/schema/send-otp-req-schema'
export {
  otpVerificationTypeSchema,
  verifyOtpReqSchema,
} from '#/features/auth/schema/verify-otp-req-schema'
