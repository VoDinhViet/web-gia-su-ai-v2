import * as React from 'react'
import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'

import { SidebarInset, SidebarProvider } from '#/components/ui/sidebar'
import { AppHeader } from '#/components/layouts/authed/AppHeader'
import { AppSidebar } from '#/components/layouts/authed/AppSidebar'
import { getAuthSession, getProfile } from '#/features/auth'

export const Route = createFileRoute('/(authed)')({
  beforeLoad: async () => {
    const session = await getAuthSession()

    if (!session.isAuthenticated) {
      throw redirect({ to: '/login' })
    }
  },
  loader: () => getProfile(),
  component: AuthedLayout,
})

function AuthedLayout() {
  const profile = Route.useLoaderData()

  return (
    <SidebarProvider
      defaultOpen
      style={
        {
          '--sidebar-width': '16rem',
          '--header-height': '4rem',
        } as React.CSSProperties
      }
    >
      <AppSidebar />
      <SidebarInset className="bg-[#f8f9fa]">
        <AppHeader profile={profile} />
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  )
}
