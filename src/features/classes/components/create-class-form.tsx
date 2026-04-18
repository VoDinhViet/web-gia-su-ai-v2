import { useForm } from '@tanstack/react-form'
import { useLoaderData } from '@tanstack/react-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ArrowRightIcon } from 'lucide-react'

import { Button } from '#/components/ui/button'
import { Field, FieldError } from '#/components/ui/field'
import { Input } from '#/components/ui/input'
import { Label } from '#/components/ui/label'
import { Textarea } from '#/components/ui/textarea'
import { createClassReqSchema } from '#/features/classes/schemas/create-class-req-schema'
import { createClass } from '#/features/classes/server-fns/create-class.server-fn'
import { UserRole } from '#/features/users/types/user.types'
import { toast } from 'sonner'
import { TeacherCombobox } from './teacher-combobox.tsx'

interface CreateClassFormProps {
  onClose: () => void
}

export function CreateClassForm({ onClose }: CreateClassFormProps) {
  const queryClient = useQueryClient()
  const profile = useLoaderData({ from: '/(authed)' })

  console.log('profile', profile)
  const isTeacher = profile?.role === UserRole.TEACHER

  const mutation = useMutation({
    mutationFn: createClass,
    onSuccess: () => {
      toast.success('Tạo lớp học thành công')
      queryClient.invalidateQueries({ queryKey: ['classes'] })
      onClose()
    },
    onError: (error) => {
      toast.error(error.message || 'Có lỗi xảy ra khi tạo lớp học')
    },
  })

  const form = useForm({
    defaultValues: {
      name: '',
      description: '',
      teacher_id: isTeacher ? profile.user_id : '',
    },
    validators: {
      onSubmit: createClassReqSchema,
    },
    onSubmit: async ({ value }) => {
      mutation.mutate({ data: value })
    },
  })

  return (
    <form
      id="create-class-form"
      noValidate
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
    >
      <div className="space-y-4">
        <form.Field
          name="name"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && field.state.meta.errors.length > 0

            return (
              <Field data-invalid={isInvalid}>
                <Label
                  htmlFor={field.name}
                  className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground"
                >
                  Tên lớp học
                </Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  placeholder="Ví dụ: Toán nâng cao 12A2"
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />

        <form.Field
          name="teacher_id"
          children={(field) => {
            if (isTeacher) return null

            const isInvalid =
              field.state.meta.isTouched && field.state.meta.errors.length > 0

            return (
              <Field data-invalid={isInvalid}>
                <Label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Giáo viên phụ trách
                </Label>
                <TeacherCombobox
                  value={field.state.value}
                  onChange={(value) => field.handleChange(value)}
                  isInvalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />

        <form.Field
          name="description"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && field.state.meta.errors.length > 0

            return (
              <Field data-invalid={isInvalid}>
                <Label
                  htmlFor={field.name}
                  className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground"
                >
                  Mô tả lớp học
                </Label>
                <Textarea
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  placeholder="Nhập mô tả chi tiết về lớp học..."
                  className="min-h-[120px] resize-none"
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />
      </div>

      <div className="flex items-center justify-between border-t border-border pt-6">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          {mutation.isPending ? (
            <>
              <div className="size-1.5 rounded-full bg-primary animate-pulse" />
              Đang khởi tạo lớp...
            </>
          ) : (
            <>
              <div className="size-1.5 rounded-full bg-emerald-500" />
              Sẵn sàng khởi tạo
            </>
          )}
        </div>

        <form.Subscribe
          selector={(state) => [state.canSubmit]}
          children={([canSubmit]) => (
            <div className="flex items-center gap-3">
              <Button
                onClick={onClose}
                type="reset"
                variant="ghost"
                className="font-bold"
                disabled={mutation.isPending}
              >
                Hủy bỏ
              </Button>
              <Button
                type="submit"
                className="font-black px-6"
                disabled={!canSubmit || mutation.isPending}
              >
                {mutation.isPending ? 'Đang tạo...' : 'Tạo lớp ngay'}
                <ArrowRightIcon className="ml-2 size-4" />
              </Button>
            </div>
          )}
        />
      </div>
    </form>
  )
}
