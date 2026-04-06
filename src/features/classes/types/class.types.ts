export type ClassStatus = 'draft' | 'open' | 'ongoing'

export type ClassLevel = 'grade-6' | 'grade-7' | 'grade-8' | 'grade-9' | 'grade-10' | 'grade-11' | 'grade-12'

export type TeachingClass = {
  id: string
  name: string
  subject: string
  level: ClassLevel
  schedule: string
  room: string
  studentCount: number
  capacity: number
  description?: string
  status: ClassStatus
  startDate: string
  cover_url?: string
}
