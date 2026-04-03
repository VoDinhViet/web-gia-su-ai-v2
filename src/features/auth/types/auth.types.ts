

export type LoginRes = {
  success : boolean,
  message?: string
  user_id?: string
  email?: string
  username?: string
  access_token?: string
  refresh_token?: string
}

export type RegisterRes = {
  message?: string
}

export type VerifyOtpRes = {
  success?: boolean
  message?: string
  reset_token?: string
  user_id?: string
  email?: string
}

export type SendOtpRes = {
  message?: string
}

export type ResetPasswordRes = {
  message?: string
}
