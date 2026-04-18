import type { PaginatedResponse } from '#/lib/api.types'

export enum UserRole {
  STUDENT = 'student',
  TEACHER = 'teacher',
  PARENT = 'parent',
  ADMIN = 'admin',
}

export enum UserStatus {
  ACTIVE = 'active',
  PENDING = 'pending',
  SUSPENDED = 'suspended',
}

export type User = {
  user_id: string
  full_name: string
  email: string
  username: string
  role: UserRole
  status: UserStatus
  created_at: string
}

export type UsersPaginatedResponse = PaginatedResponse<User, 'users'>

export type UserGrowth = {
  date: string
  count: number
}

export type UserStats = {
  total_users: number
  total_students: number
  total_teachers: number
  active_users: number
  locked_users: number
  new_registrations: number
  total_active_courses: number
  user_growth: UserGrowth[]
}
