import { createServerFn } from '@tanstack/react-start'

import { useAppSession } from '#/hooks/use-app-session'

export const getAuthSession = createServerFn({ method: 'GET' }).handler(async () => {
  const session = await useAppSession()
  const accessToken = session.data.accessToken

  return {
    isAuthenticated: !!accessToken,
    accessToken: accessToken,
    userId: session.data.userId,
    email: session.data.email,
  }
})
