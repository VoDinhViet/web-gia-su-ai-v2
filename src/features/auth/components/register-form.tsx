import { useMutation } from '@tanstack/react-query'
import { Link, useNavigate } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { ArrowRightIcon, LoaderCircleIcon } from 'lucide-react'
import { toast } from 'sonner'

import { sendOtp } from '#/features/auth/server-fns/send-otp.server-fn'
import { Button } from '#/components/ui/button'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '#/components/ui/field'
import { Input } from '#/components/ui/input'
import { registerReqSchema } from '#/features/auth/schemas/register-req-schema'
import { registerWithEmailPassword } from '#/features/auth/server-fns/register.server-fn'
import type { OtpVerificationType } from '#/features/auth/schemas/verify-otp-req-schema'

function getRegisterErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message
  }

  return 'Đăng ký thất bại. Vui lòng thử lại.'
}

export function RegisterForm() {
  const navigate = useNavigate()
  const otpType: OtpVerificationType = 'REGISTRATION'
  const registerMutation = useMutation({
    mutationFn: registerWithEmailPassword,
    onError: (error) => {
      toast.error(getRegisterErrorMessage(error))
    },
  })
  const sendOtpMutation = useMutation({
    mutationFn: sendOtp,
    onError: (error) => {
      toast.error(getRegisterErrorMessage(error))
    },
  })

  const form = useForm({
    defaultValues: {
      full_name: '',
      username: '',
      email: '',
      password: '',
      confirm_password: '',
    },
    validators: {
      onChange: registerReqSchema,
      onSubmit: registerReqSchema,
    },
    onSubmit: async ({ value }) => {
      registerMutation.reset()
      sendOtpMutation.reset()
      await registerMutation.mutateAsync({
        data: value,
      })
      await sendOtpMutation.mutateAsync({
        data: {
          email: value.email,
          type: otpType,
        },
      })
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
            name="full_name"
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
                    disabled={
                      registerMutation.isPending || sendOtpMutation.isPending
                    }
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />

          <form.Field
            name="username"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && field.state.meta.errors.length > 0

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Tên đăng nhập</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="text"
                    placeholder="nguyenvana"
                    autoComplete="username"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
                    disabled={
                      registerMutation.isPending || sendOtpMutation.isPending
                    }
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />

          <form.Field
            name="email"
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
                    disabled={
                      registerMutation.isPending || sendOtpMutation.isPending
                    }
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />

          <form.Field
            name="password"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && field.state.meta.errors.length > 0

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Mật khẩu</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="password"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
                    disabled={
                      registerMutation.isPending || sendOtpMutation.isPending
                    }
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />

          <form.Field
            name="confirm_password"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && field.state.meta.errors.length > 0

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Xác nhận mật khẩu</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="password"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
                    disabled={
                      registerMutation.isPending || sendOtpMutation.isPending
                    }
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
                className="mt-2 flex w-full items-center justify-center gap-2 font-bold text-white shadow-lg transition-all hover:opacity-95 active:scale-[0.98]"
                disabled={
                  !canSubmit ||
                  isSubmitting ||
                  registerMutation.isPending ||
                  sendOtpMutation.isPending
                }
              >
                {isSubmitting ||
                registerMutation.isPending ||
                sendOtpMutation.isPending ? (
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
