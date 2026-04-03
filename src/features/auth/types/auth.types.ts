
export type LoginRes = {
  success: boolean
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

export type ProfilePreferences = {
  language: string
  theme: string
}

export type Profile = {
  avatar_url: string | null
  bio: string | null
  created_at: string | null
  email: string
  email_verified: boolean
  full_name: string
  is_verify: boolean
  last_login: string | null
  preferences: ProfilePreferences | null
  role: string | null
  status: string | null
  update_at: string | null
  user_id: string
  username: string
}
