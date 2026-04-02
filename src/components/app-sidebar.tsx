import { Link, useRouterState } from '@tanstack/react-router'
import { GraduationCapIcon } from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '#/components/ui/sidebar'
import { MAIN_NAV_ITEMS, SYSTEM_NAV_ITEMS } from '#/components/app-sidebar-nav'
import type { SidebarNavItem } from '#/types/sidebar-nav.types'

function isItemActive(pathname: string, item: SidebarNavItem) {
  if (item.kind !== 'link') {
    return false
  }

  if (item.match === 'prefix') {
    return pathname === item.to || pathname.startsWith(`${item.to}/`)
  }

  return pathname === item.to
}

function NavItem({
  item,
  pathname,
}: {
  item: SidebarNavItem
  pathname: string
}) {
  const Icon = item.icon
  const isActive = isItemActive(pathname, item)

  if (item.kind === 'link') {
    return (
      <SidebarMenuItem key={item.id}>
        <SidebarMenuButton
          asChild
          isActive={isActive}
          className="h-12  text-sm data-[active=true]:bg-primary data-[active=true]:text-background font-medium group-data-[collapsible=icon]:p-2! [&>svg]:size-4! px-4 capitalize"
        >
          <Link to={item.to}>
            <Icon />
            <span>{item.title}</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    )
  }

  return (
    <SidebarMenuItem key={item.id}>
      <SidebarMenuButton className="h-12  text-sm data-[active=true]:bg-primary data-[active=true]:text-background font-medium group-data-[collapsible=icon]:p-2! [&>svg]:size-4! px-4 capitalize">
        <Icon />
        <span>{item.title}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

export function AppSidebar() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  return (
    <Sidebar className="border-none">
      <SidebarHeader className="p-6 pb-2">
        <Link
          to="/"
          className="flex items-center gap-3 transition-opacity hover:opacity-80"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
            <GraduationCapIcon className="size-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-sidebar-foreground">
              Gia sư AI
            </span>
            <span className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-sidebar-foreground/70">
              Quản trị giáo dục số
            </span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-4 py-6">
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu className="gap-3">
              {MAIN_NAV_ITEMS.map((item) => (
                <NavItem key={item.id} item={item} pathname={pathname} />
              ))}
              {SYSTEM_NAV_ITEMS.map((item) => (
                <NavItem key={item.id} item={item} pathname={pathname} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
