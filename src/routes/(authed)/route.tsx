import * as React from 'react'
import { Outlet, createFileRoute } from '@tanstack/react-router'

import { SidebarInset, SidebarProvider } from '#/components/ui/sidebar'
import { AppHeader } from '#/components/layouts/authed/AppHeader'
import { AppSidebar } from '#/components/layouts/authed/AppSidebar'
import { getProfile } from '#/features/auth'

export const Route = createFileRoute('/(authed)')({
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
        <main className="min-h-screen p-6 md:p-10">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
