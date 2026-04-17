import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import { SidebarInset, SidebarProvider } from '#/components/ui/sidebar'
import { AppHeader } from '#/components/layouts/authed/AppHeader'
import { AppSidebar } from '#/components/layouts/authed/AppSidebar'
import { getAuthSession, getProfile } from '#/features/auth'

export const Route = createFileRoute('/(authed)')({
  beforeLoad: async () => {
    const session = await getAuthSession()
    if (!session.isAuthenticated) {
      throw redirect({
        to: '/login',
      })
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
      <SidebarInset className="bg-background-alt">
        <AppHeader profile={profile ?? undefined} />
        <main className="min-h-screen p-4 md:p-6 lg:p-10">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
