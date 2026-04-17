import { Outlet, createFileRoute } from '@tanstack/react-router'
import { SidebarInset, SidebarProvider } from '#/components/ui/sidebar'
import { CourseHeader } from '#/components/layouts/authed/CourseHeader'
import { getProfile } from '#/features/auth'

export const Route = createFileRoute('/(courses)')({
  loader: () => getProfile(),
  component: DetailLayout,
})

function DetailLayout() {
  const profile = Route.useLoaderData()

  return (
    <SidebarProvider
      defaultOpen={false}
      style={
        {
          '--sidebar-width': '0px',
          '--header-height': '4rem',
        } as React.CSSProperties
      }
    >
      <SidebarInset className="bg-background-alt ml-0">
        <CourseHeader profile={profile ?? undefined} />
        <main className="min-h-screen p-4 md:p-6 lg:p-10">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
