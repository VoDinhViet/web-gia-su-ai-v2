import * as React from 'react'
import { isAxiosError } from 'axios'
import { useMutation } from '@tanstack/react-query'
import { Link, useNavigate } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { ArrowRightIcon, LoaderCircleIcon } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '#/components/ui/button'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '#/components/ui/field'
import { loginReqSchema } from '#/features/auth/schema/login-req-schema'
import { Input } from '#/components/ui/input'
import { loginWithEmailPassword } from '#/features/auth/api/login.server-fn'

function getLoginErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message
  }

  return 'Đăng nhập thất bại. Vui lòng thử lại.'
}

export function LoginForm() {
  const loginMutation = useMutation({
    mutationFn: loginWithEmailPassword,
    onError: (error) => {
      toast.error(getLoginErrorMessage(error))
    },
  })

  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    validators: {
      onChange: loginReqSchema,
      onSubmit: loginReqSchema,
    },
    onSubmit: async ({ value }) => {
      loginMutation.reset()

      await loginMutation.mutateAsync({
        data: value,
      })
    },
  })

  return (
    <div className="rounded-2xl border border-slate-200/50 bg-white/80 p-8 shadow-[0_8px_32px_-4px_rgba(26,28,30,0.06)] backdrop-blur-xl md:p-10">
      <div className="mb-8">
        <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-900">
          Chào mừng trở lại
        </h2>
        <p className="text-slate-500">
          Vui lòng nhập thông tin của bạn để tiếp tục.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          form.handleSubmit()
        }}
        noValidate
        className="space-y-6"
      >
        <FieldGroup className="gap-6">
          {/* Email Field */}
          <form.Field
            name="email"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && field.state.meta.errors.length > 0

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Địa chỉ Email</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    autoFocus
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
                    disabled={loginMutation.isPending}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />

          {/* Password Field */}
          <form.Field
            name="password"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && field.state.meta.errors.length > 0

              return (
                <Field data-invalid={isInvalid}>
                  <div className="ml-1 flex w-full items-center justify-between">
                    <FieldLabel
                      htmlFor={field.name}
                      className="font-semibold text-inherit"
                    >
                      Mật khẩu
                    </FieldLabel>
                    <Link
                      to="/forgot-password"
                      className="text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800"
                    >
                      Quên mật khẩu?
                    </Link>
                  </div>

                  <Input
                    id={field.name}
                    name={field.name}
                    type="password"
                    placeholder="••••••••"
                    autoComplete="current-password"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
                    disabled={loginMutation.isPending}
                  />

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
                disabled={!canSubmit || isSubmitting || loginMutation.isPending}
              >
                {isSubmitting || loginMutation.isPending ? (
                  <>
                    <LoaderCircleIcon className="size-5 animate-spin" />
                    Đang đăng nhập...
                  </>
                ) : (
                  <>
                    Đăng nhập
                    <ArrowRightIcon className="size-5" />
                  </>
                )}
              </Button>
            )}
          />
        </FieldGroup>
      </form>

      <p className="mt-10 text-center text-sm font-medium text-slate-500">
        Chưa có tài khoản?{' '}
        <Link
          to="/register"
          className="font-bold text-blue-700 hover:underline"
        >
          Đăng ký miễn phí
        </Link>
      </p>
    </div>
  )
}
