import {
  BookOpenIcon,
  GraduationCapIcon,
  UsersIcon,
} from 'lucide-react'

import type { SidebarNavItem } from '#/constants/app.types'

export const NAV_ITEMS: SidebarNavItem[] = [
  {
    id: 'courses',
    title: 'Khóa học của tôi',
    to: '/courses',
    icon: GraduationCapIcon,
    match: 'prefix',
  },
  {
    id: 'users',
    title: 'Người dùng',
    to: '/users',
    icon: UsersIcon,
    match: 'prefix',
  },
  {
    id: 'classes',
    title: 'Lớp học',
    to: '/classes',
    icon: BookOpenIcon,
    match: 'prefix',
  },
]
