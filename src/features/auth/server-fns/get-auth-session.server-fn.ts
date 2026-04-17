import { createServerFn } from '@tanstack/react-start'

import { useAppSession } from '#/hooks/use-app-session'

export const getAuthSession = createServerFn({ method: 'GET' }).handler(async () => {
  const session = await useAppSession()
  const accessToken = session.data.accessToken

  return {
    isAuthenticated: true,
    accessToken: accessToken ?? 'mock-token',
    userId: session.data.userId ?? 'demo-user-id',
    email: session.data.email ?? 'demo.user@hanei.edu.vn',
  }
})
