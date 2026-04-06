import * as React from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { useMutation } from '@tanstack/react-query'
import { KeyRoundIcon, LoaderCircleIcon } from 'lucide-react'
import { toast } from 'sonner'

import { resetPassword } from '#/features/auth/server-fns/reset-password.server-fn'
import { Button } from '#/components/ui/button'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '#/components/ui/field'
import { Input } from '#/components/ui/input'

type ResetPasswordFormProps = {
  email: string
  reset_token?: string
}

export function ResetPasswordForm({
  email,
  reset_token,
}: ResetPasswordFormProps) {
  const navigate = useNavigate()

  const resetPasswordMutation = useMutation({
    mutationFn: resetPassword,
    onError: (error) => {
      const msg = error instanceof Error ? error.message : 'Đổi mật khẩu thất bại. Vui lòng thử lại.'
      toast.error(msg)
    },
    onSuccess: () => {
      toast.success('Mật khẩu tài khoản đã được thay đổi thành công.')
      navigate({ to: '/login' })
    },
  })

  const isLoading = resetPasswordMutation.isPending

  const form = useForm({
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
    onSubmit: ({ value }) => {
      if (!reset_token) {
        toast.error('Token xác thực không hợp lệ. Vui lòng thao tác lại từ đầu.')
        return
      }

      resetPasswordMutation.mutate({
        data: {
          reset_token,
          new_password: value.password,
          confirm_password: value.confirmPassword,
        },
      })
    },
  })

  return (
    <div className="rounded-2xl border border-slate-200/50 bg-white/90 p-8 shadow-[0_8px_32px_-4px_rgba(26,28,30,0.08)] backdrop-blur-xl md:p-10">
      <div className="mb-8">
        <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-900">
          Đặt lại mật khẩu
        </h2>
        <p className="text-slate-500">
          Tạo mật khẩu mới cho tài khoản{' '}
          <span className="font-semibold text-slate-700">{email}</span>.
        </p>
      </div>

      <form
        noValidate
        className="space-y-6"
        onSubmit={(event) => {
          event.preventDefault()
          event.stopPropagation()
          form.handleSubmit()
        }}
      >
        <FieldGroup>
          <form.Field
            name="password"
            validators={{
              onChange: ({ value }) => {
                if (!value) return { message: 'Vui lòng nhập mật khẩu mới.' }
                if (value.length < 8)
                  return { message: 'Mật khẩu mới phải có ít nhất 8 ký tự.' }
                return undefined
              },
            }}
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && field.state.meta.errors.length > 0

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Mật khẩu mới</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="password"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    autoFocus
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={isInvalid}
                    disabled={isLoading}
                  />
                  {isInvalid ? (
                    <FieldError errors={field.state.meta.errors} />
                  ) : null}
                </Field>
              )
            }}
          />

          <form.Field
            name="confirmPassword"
            validators={{
              onChangeListenTo: ['password'],
              onChange: ({ value, fieldApi }) => {
                if (!value)
                  return { message: 'Vui lòng xác nhận mật khẩu mới.' }
                if (value !== fieldApi.form.getFieldValue('password'))
                  return { message: 'Mật khẩu xác nhận chưa khớp.' }
                return undefined
              },
            }}
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && field.state.meta.errors.length > 0

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>
                    Xác nhận mật khẩu mới
                  </FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="password"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={isInvalid}
                    disabled={isLoading}
                  />
                  {isInvalid ? (
                    <FieldError errors={field.state.meta.errors} />
                  ) : null}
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
                    Đang cập nhật mật khẩu...
                  </>
                ) : (
                  <>
                    Cập nhật mật khẩu
                    <KeyRoundIcon className="size-5" />
                  </>
                )}
              </Button>
            )}
          />
        </FieldGroup>
      </form>

      <p className="mt-10 text-center text-sm font-medium text-slate-500">
        Quay lại trang đăng nhập?{' '}
        <Link to="/login" className="font-bold text-blue-700 hover:underline">
          Đăng nhập
        </Link>
      </p>
    </div>
  )
}
