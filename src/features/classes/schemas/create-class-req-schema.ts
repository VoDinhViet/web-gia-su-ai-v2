import { z } from 'zod'

export const createClassReqSchema = z.object({
  name: z.string().trim().min(1, 'Vui lòng nhập tên lớp học'),
  description: z.string().trim().min(1, 'Vui lòng nhập mô tả lớp học'),
  teacher_id: z.string().trim().min(1, 'Vui lòng chọn giáo viên'),
})
