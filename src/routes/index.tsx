import { createFileRoute, redirect } from '@tanstack/react-router'
import { getAuthSession } from '#/features/auth'

export const Route = createFileRoute('/')({
  loader: async () => {
    const session = await getAuthSession()
    
    if (!session.isAuthenticated) {
      throw redirect({
        to: '/login',
      })
    }

    throw redirect({
      to: '/courses',
    })
  },
})
