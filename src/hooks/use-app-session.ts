import { useSession } from '@tanstack/react-start/server'

export type AppSessionData = {
  accessToken?: string
  refreshToken?: string
  userId?: string
  email?: string
}

export function useAppSession() {
  return useSession<AppSessionData>({
    name: 'app_session',
    password: process.env.SESSION_SECRET!, // Must be >= 32 chars
    maxAge: 60 * 60 * 24 * 7,
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      httpOnly: true,
    },
  })
}
