import { useMutation } from '@tanstack/react-query'
import { Link, useNavigate } from '@tanstack/react-router'
import { LoaderCircleIcon, SendHorizontalIcon } from 'lucide-react'
import { useForm } from '@tanstack/react-form'
import { toast } from 'sonner'

import { sendOtp } from '#/features/auth/server-fns/send-otp.server-fn'
import { Button } from '#/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '#/components/ui/field'
import { Input } from '#/components/ui/input'
import type { OtpVerificationType } from '#/features/auth/schemas/verify-otp-req-schema'

function getForgotPasswordErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message
  }

  return 'Gửi OTP thất bại. Vui lòng thử lại.'
}

export function ForgotPasswordForm() {
  const navigate = useNavigate()
  const otpType: OtpVerificationType = 'RESET_PASSWORD'
  const sendOtpMutation = useMutation({
    mutationFn: sendOtp,
    onError: (error) => {
      toast.error(getForgotPasswordErrorMessage(error))
    },
  })

  const form = useForm({
    defaultValues: {
      email: '',
    },
    onSubmit: async ({ value }) => {
      sendOtpMutation.reset()
      await sendOtpMutation.mutateAsync({
        data: {
          email: value.email,
          type: otpType,
        },
      })
      await navigate({
        to: '/verify-otp',
        search: {
          flow: 'reset-password',
          email: value.email,
        },
      })
    },
  })

  return (
    <div className="rounded-2xl border border-slate-200/50 bg-white/85 p-8 shadow-[0_8px_32px_-4px_rgba(26,28,30,0.08)] backdrop-blur-xl md:p-10">
      <div className="mb-8">
        <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-900">Quên mật khẩu</h2>
        <p className="text-slate-500">Nhập email đăng ký, chúng tôi sẽ gửi mã OTP để đặt lại mật khẩu.</p>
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
              const isInvalid = field.state.meta.isTouched && field.state.meta.errors.length > 0

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Email đăng ký</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    autoFocus
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={isInvalid}
                    disabled={sendOtpMutation.isPending}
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
                  !canSubmit || isSubmitting || sendOtpMutation.isPending
                }
              >
                {isSubmitting || sendOtpMutation.isPending ? (
                  <>
                    <LoaderCircleIcon className="size-5 animate-spin" />
                    Đang gửi OTP...
                  </>
                ) : (
                  <>
                    Gửi mã OTP
                    <SendHorizontalIcon className="size-5" />
                  </>
                )}
              </Button>
            )}
          />
        </FieldGroup>
      </form>

      <p className="mt-10 text-center text-sm font-medium text-slate-500">
        Nhớ mật khẩu rồi?{' '}
        <Link to="/login" className="font-bold text-blue-700 hover:underline">
          Đăng nhập
        </Link>
      </p>
    </div>
  )
}
