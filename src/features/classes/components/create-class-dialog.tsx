import { ClipboardPlusIcon } from 'lucide-react'

import { Button } from '#/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '#/components/ui/dialog'
import { CreateClassForm } from './create-class-form'
import { useState } from 'react'

export function CreateClassDialog() {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size={'lg'}>
          <ClipboardPlusIcon className="mr-2 size-5" />
          Tạo lớp mới
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className=' tracking-tight font-bold'>Tạo lớp học mới</DialogTitle>
          <DialogDescription>
            Điền thông tin cơ bản để khởi tạo một lớp học mới cho giáo viên phụ trách.
          </DialogDescription>
        </DialogHeader>
        <CreateClassForm onClose={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  )
}
