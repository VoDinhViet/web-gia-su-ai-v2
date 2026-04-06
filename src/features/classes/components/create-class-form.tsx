import { useForm } from '@tanstack/react-form'
import { ArrowRightIcon, Users2Icon } from 'lucide-react'

import { Button } from '#/components/ui/button'
import { Field, FieldError } from '#/components/ui/field'
import { Input } from '#/components/ui/input'
import { Label } from '#/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'
import { Textarea } from '#/components/ui/textarea'
import { createClassReqSchema } from '#/features/classes/schemas/create-class-req-schema'
import type { ClassStatus } from '#/features/classes/types/class.types'
import { useState } from 'react'

const statusLabels: Record<ClassStatus, string> = {
  draft: 'Bản nháp',
  open: 'Đang mở',
  ongoing: 'Đang diễn ra',
}

interface CreateClassFormProps {
  onClose: () => void
}

export function CreateClassForm({ onClose }: CreateClassFormProps) {
  const form = useForm({
    defaultValues: {
      name: '',
      description: '',
      status: 'draft' as ClassStatus,
      capacity: 30,
    },
    validators: {
      // onChange: createClassReqSchema,
      onSubmit: createClassReqSchema,
    },
    onSubmit: async () => {
      // Placeholder for create class mutation integration.
    },
  })

  return (
    <form
      id="create-class-form"
      noValidate
      className="space-y-4"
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
                  Mô tả
                </Label>
                <Textarea
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  placeholder="Nhập mô tả chi tiết về lớp học..."
                  className="min-h-[100px]"
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <form.Field
            name="status"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && field.state.meta.errors.length > 0

              return (
                <Field data-invalid={isInvalid}>
                  <Label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Trạng thái
                  </Label>
                  <Select
                    value={field.state.value}
                    onValueChange={(value) =>
                      field.handleChange(value as ClassStatus)
                    }
                  >
                    <SelectTrigger aria-invalid={isInvalid}>
                      <SelectValue placeholder="Chọn trạng thái" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(statusLabels).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />

          <form.Field
            name="capacity"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && field.state.meta.errors.length > 0

              return (
                <Field data-invalid={isInvalid}>
                  <Label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Sỉ số tối đa
                  </Label>
                  <div className="flex items-center gap-3">
                    <Input
                      id={field.name}
                      name={field.name}
                      type="number"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(Number(event.target.value))
                      }
                      aria-invalid={isInvalid}
                    />
                    <div className="flex shrink-0 h-9 items-center gap-2 whitespace-nowrap rounded-lg bg-muted px-4 py-2 text-xs font-bold text-muted-foreground">
                      <Users2Icon className="size-4" />
                      Học viên
                    </div>
                  </div>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-6">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          <div className="size-1.5 rounded-full bg-primary animate-pulse" />
          Đang lưu bản nháp
        </div>

        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting]}
          children={([canSubmit, isSubmitting]) => (
            <div className="flex items-center gap-3">
              <Button
                onClick={onClose}
                type="reset"
                variant="ghost"
                className="font-bold"
              >
                Hủy bỏ
              </Button>
              <Button
                type="submit"
                className="font-black px-6"
                disabled={!canSubmit || isSubmitting}
              >
                Hoàn tất tạo lớp
                <ArrowRightIcon className="ml-2 size-4" />
              </Button>
            </div>
          )}
        />
      </div>
    </form>
  )
}
