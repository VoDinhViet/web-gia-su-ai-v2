import * as React from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { ArrowRightIcon, LoaderCircleIcon } from 'lucide-react'

import { Button } from '#/components/ui/button'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '#/components/ui/field'
import { Input } from '#/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'

const roles = [
  { value: 'student', label: 'Học sinh' },
  { value: 'teacher', label: 'Gia sư' },
  { value: 'parent', label: 'Phụ huynh' },
] as const

export function RegisterForm() {
  const [isLoading, setIsLoading] = React.useState(false)
  const navigate = useNavigate()

  const form = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      role: '',
    },
    onSubmit: async ({ value }) => {
      setIsLoading(true)
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setIsLoading(false)
      await navigate({
        to: '/verify-otp',
        search: {
          flow: 'register',
          email: value.email,
        },
      })
    },
  })

  return (
    <div className="rounded-2xl border border-slate-200/50 bg-white/85 p-8 shadow-[0_8px_32px_-4px_rgba(26,28,30,0.08)] backdrop-blur-xl md:p-10">
      <div className="mb-8">
        <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-900">
          Tạo tài khoản mới
        </h2>
        <p className="text-slate-500">
          Điền thông tin cơ bản để bắt đầu với Gia Sư AI.
        </p>
      </div>

      <form
        id="register-form"
        noValidate
        className="space-y-6"
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
      >
        <FieldGroup className="gap-6">
          <form.Field
            name="fullName"
            validators={{
              onChange: ({ value }) => {
                if (!value.trim()) return { message: 'Vui lòng nhập họ và tên.' }
                if (value.trim().length < 2)
                  return { message: 'Họ và tên phải có ít nhất 2 ký tự.' }
                return undefined
              },
            }}
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && field.state.meta.errors.length > 0

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Họ và tên</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="text"
                    placeholder="Nguyen Van A"
                    autoComplete="name"
                    autoFocus
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
                    disabled={isLoading}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />

          <form.Field
            name="email"
            validators={{
              onChange: ({ value }) => {
                if (!value) return { message: 'Vui lòng nhập email.' }
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
                  return { message: 'Vui lòng nhập email hợp lệ.' }
                return undefined
              },
            }}
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && field.state.meta.errors.length > 0

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
                    disabled={isLoading}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />

          <form.Field
            name="role"
            validators={{
              onChange: ({ value }) => {
                if (!value) return { message: 'Vui lòng chọn vai trò.' }
                return undefined
              },
            }}
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && field.state.meta.errors.length > 0

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Vai trò</FieldLabel>
                  <Select
                    name={field.name}
                    value={field.state.value}
                    onValueChange={field.handleChange}
                    disabled={isLoading}
                  >
                    <SelectTrigger
                      id={field.name}
                      onBlur={field.handleBlur}
                      aria-invalid={isInvalid}
                    >
                      <SelectValue placeholder="Chọn vai trò của bạn" />
                    </SelectTrigger>
                    <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role.value} value={role.value}>
                        {role.label}
                      </SelectItem>
                    ))}
                    </SelectContent>
                  </Select>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />

          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <Button
                type="submit"
                className="mt-2 flex w-full items-center justify-center gap-2 font-bold text-white shadow-lg transition-all hover:opacity-95 active:scale-[0.98]"
                disabled={!canSubmit || isSubmitting || isLoading}
              >
                {isSubmitting || isLoading ? (
                  <>
                    <LoaderCircleIcon className="size-5 animate-spin" />
                    Đang tạo tài khoản...
                  </>
                ) : (
                  <>
                    Đăng ký
                    <ArrowRightIcon className="size-5" />
                  </>
                )}
              </Button>
            )}
          />
        </FieldGroup>
      </form>

      <p className="mt-10 text-center text-sm font-medium text-slate-500">
        Đã có tài khoản?{' '}
        <Link to="/login" className="font-bold text-blue-700 hover:underline">
          Đăng nhập
        </Link>
      </p>
    </div>
  )
}
