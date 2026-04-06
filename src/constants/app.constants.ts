import {
  BookOpenIcon,
  LayoutDashboardIcon,
  Settings2Icon,
  UserCogIcon,
  UsersIcon,
} from 'lucide-react'

import type { SidebarNavItem } from '#/constants/app.types'

export const NAV_ITEMS: SidebarNavItem[] = [
  {
    kind: 'link',
    id: 'dashboard',
    title: 'Thống kê',
    to: '/',
    icon: LayoutDashboardIcon,
    match: 'exact',
  },
  {
    kind: 'link',
    id: 'users',
    title: 'Người dùng',
    to: '/users',
    icon: UsersIcon,
    match: 'prefix',
  },
  {
    kind: 'link',
    id: 'classes',
    title: 'Lop hoc',
    to: '/classes',
    icon: BookOpenIcon,
    match: 'prefix',
  },
  {
    kind: 'action',
    id: 'roles',
    title: 'Vai trò & quyền',
    icon: UserCogIcon,
  },
  {
    kind: 'action',
    id: 'settings',
    title: 'Cấu hình hệ thống',
    icon: Settings2Icon,
  },
]
