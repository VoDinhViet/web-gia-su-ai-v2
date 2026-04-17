import type { LucideIcon } from 'lucide-react'
import type { FileRoutesByTo } from '#/routeTree.gen'

export type AppRoutePath = keyof FileRoutesByTo
export type RouteMatchMode = 'exact' | 'prefix'

export type SidebarNavItem = Readonly<{
  id: string
  title: string
  to?: AppRoutePath
  icon: LucideIcon
  match?: RouteMatchMode
}>

