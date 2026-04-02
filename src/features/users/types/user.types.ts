export type UserRole = 'student' | 'teacher' | 'parent' | 'admin'
export type UserStatus = 'active' | 'pending' | 'suspended'

export type User = {
  id: string
  fullName: string
  email: string
  role: UserRole
  status: UserStatus
  joinedAt: string
}
