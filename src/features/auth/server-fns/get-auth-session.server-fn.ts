import { createServerFn } from '@tanstack/react-start'

import { useAppSession } from '#/hooks/use-app-session'

export const getAuthSession = createServerFn({ method: 'GET' }).handler(async () => {
  const session = await useAppSession()
  const accessToken = session.data.accessToken

  return {
    isAuthenticated: Boolean(accessToken),
    accessToken: accessToken ?? null,
    userId: session.data.userId ?? null,
    email: session.data.email ?? null,
  }
})
