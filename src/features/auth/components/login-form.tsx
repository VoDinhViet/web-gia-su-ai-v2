import { useMutation } from '@tanstack/react-query'
import { Link, isRedirect } from '@tanstack/react-router'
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
import { loginReqSchema } from '#/features/auth/schemas/login-req-schema'
import { Input } from '#/components/ui/input'
import { loginWithEmailPassword } from '#/features/auth/server-fns/login.server-fn'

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
      if (isRedirect(error)) return
      toast.error(getLoginErrorMessage(error))
    },
  })

  const form = useForm({
    defaultValues: {
      username_or_email: '',
      password: '',
    },
    validators: {
      onChange: loginReqSchema,
      onSubmit: loginReqSchema,
    },
    onSubmit: async ({ value }) => {
      loginMutation.reset()

      try {
        await loginMutation.mutateAsync({
          data: value,
        })
      } catch (error) {
        if (isRedirect(error)) {
          throw error
        }
      }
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
            name="username_or_email"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && field.state.meta.errors.length > 0

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>
                    Email hoặc tên đăng nhập
                  </FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="text"
                    placeholder="name@example.com hoặc nguyenvana"
                    autoComplete="username"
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
