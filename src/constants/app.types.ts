import type { LucideIcon } from 'lucide-react'
import type { FileRoutesByTo } from '#/routeTree.gen'

export type AppRoutePath = keyof FileRoutesByTo
export type RouteMatchMode = 'exact' | 'prefix'

export type LinkNavItem = Readonly<{
  kind: 'link'
  id: string
  title: string
  to: AppRoutePath
  icon: LucideIcon
  match?: RouteMatchMode
}>

export type ActionNavItem = Readonly<{
  kind: 'action'
  id: string
  title: string
  icon: LucideIcon
}>

export type SidebarNavItem = LinkNavItem | ActionNavItem

