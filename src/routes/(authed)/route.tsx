import * as React from 'react'
import { Outlet, createFileRoute } from '@tanstack/react-router'

import { SidebarInset, SidebarProvider } from '#/components/ui/sidebar'
import { AppHeader } from '#/components/layouts/authed/AppHeader'
import { AppSidebar } from '#/components/layouts/authed/AppSidebar'

export const Route = createFileRoute('/(authed)')({
  component: AuthedLayout,
})

function AuthedLayout() {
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
        <AppHeader profile={null} />
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  )
}
