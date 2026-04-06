import * as React from 'react'
import { useMutation } from '@tanstack/react-query'
import { Link, useNavigate, isRedirect } from '@tanstack/react-router'
import { CheckCircle2Icon, LoaderCircleIcon, RefreshCwIcon } from 'lucide-react'
import { toast } from 'sonner'

import { sendOtp } from '#/features/auth/server-fns/send-otp.server-fn'
import { verifyOtp } from '#/features/auth/server-fns/verify-otp.server-fn'
import { Button } from '#/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '#/components/ui/field'
import type { OtpVerificationType } from '#/features/auth/schemas/verify-otp-req-schema'

const OTP_LENGTH = 6

type OtpFlow = 'register' | 'reset-password'

type OtpVerificationFormProps = {
  email: string
  flow: OtpFlow
}

const flowContent: Record<
  OtpFlow,
  {
    title: string
    subtitle: string
    successMessage: string
  }
> = {
  register: {
    title: 'Xác thực tài khoản',
    subtitle: 'Nhập mã OTP để hoàn tất đăng ký tài khoản Gia Sư AI.',
    successMessage: 'Xác thực thành công. Tài khoản đã sẵn sàng sử dụng.',
  },
  'reset-password': {
    title: 'Xác thực đặt lại mật khẩu',
    subtitle: 'Nhập mã OTP để tiếp tục bước đặt lại mật khẩu.',
    successMessage: 'Xác thực thành công. Bạn có thể đặt lại mật khẩu.',
  },
}

const otpTypeByFlow: Record<OtpFlow, OtpVerificationType> = {
  register: 'REGISTRATION',
  'reset-password': 'RESET_PASSWORD',
}

function getOtpErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message
  }

  return 'Xác thực OTP thất bại. Vui lòng thử lại.'
}

export function OtpVerificationForm({ email, flow }: OtpVerificationFormProps) {
  const navigate = useNavigate()
  const [isResending, setIsResending] = React.useState(false)
  const [otp, setOtp] = React.useState(Array.from({ length: OTP_LENGTH }, () => ''))
  const [error, setError] = React.useState('')
  const [successMessage, setSuccessMessage] = React.useState('')
  const inputRefs = React.useRef<Array<HTMLInputElement | null>>([])
  const verifyOtpMutation = useMutation({
    mutationFn: verifyOtp,
    onError: (mutationError) => {
      if (isRedirect(mutationError)) return
      const message = getOtpErrorMessage(mutationError)
      setError(message)
      toast.error(message)
    },
  })
  const sendOtpMutation = useMutation({
    mutationFn: sendOtp,
    onError: (mutationError) => {
      const message = getOtpErrorMessage(mutationError)
      setError(message)
      toast.error(message)
    },
  })

  const content = flowContent[flow]

  const otpValue = otp.join('')
  const isOtpComplete = /^\d{6}$/.test(otpValue)

  const focusInput = React.useCallback((index: number) => {
    const nextInput = inputRefs.current[index]
    if (nextInput) {
      nextInput.focus()
      nextInput.select()
    }
  }, [])

  const updateOtpAtIndex = React.useCallback((index: number, value: string) => {
    setOtp((prev) => {
      const next = [...prev]
      next[index] = value
      return next
    })
  }, [])

  const handleChange = (index: number, rawValue: string) => {
    const digits = rawValue.replace(/\D/g, '')

    if (!digits) {
      updateOtpAtIndex(index, '')
      setError('')
      return
    }

    const nextOtp = [...otp]
    const writable = digits.slice(0, OTP_LENGTH - index)

    for (let offset = 0; offset < writable.length; offset += 1) {
      nextOtp[index + offset] = writable[offset] ?? ''
    }

    setOtp(nextOtp)
    setError('')

    const nextFocusIndex = Math.min(index + writable.length, OTP_LENGTH - 1)
    focusInput(nextFocusIndex)
  }

  const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace') {
      if (otp[index]) {
        updateOtpAtIndex(index, '')
        return
      }

      if (index > 0) {
        updateOtpAtIndex(index - 1, '')
        focusInput(index - 1)
      }
    }

    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault()
      focusInput(index - 1)
    }

    if (event.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      event.preventDefault()
      focusInput(index + 1)
    }
  }

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault()
    const pastedDigits = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH)

    if (!pastedDigits) return

    const nextOtp = Array.from({ length: OTP_LENGTH }, (_, index) => pastedDigits[index] ?? '')
    setOtp(nextOtp)
    setError('')

    const nextFocusIndex = Math.min(pastedDigits.length, OTP_LENGTH - 1)
    focusInput(nextFocusIndex)
  }

  const handleResendOtp = async () => {
    setError('')
    setSuccessMessage('')
    setIsResending(true)
    sendOtpMutation.reset()
    await sendOtpMutation.mutateAsync({
      data: {
        email,
        type: otpTypeByFlow[flow],
      },
    })
    setIsResending(false)
    setSuccessMessage('Mã OTP mới đã được gửi. Vui lòng kiểm tra email của bạn.')
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!isOtpComplete) {
      setError('Vui lòng nhập đầy đủ 6 chữ số OTP.')
      return
    }

    setError('')
    setSuccessMessage('')
    verifyOtpMutation.reset()

    const result = await verifyOtpMutation.mutateAsync({
      data: {
        email,
        otp: otpValue,
        type: otpTypeByFlow[flow],
      },
    })

    setSuccessMessage(content.successMessage)

    if (flow === 'register') {
      await navigate({ to: '/login' })
      return
    }

    await navigate({
      to: '/reset-password',
      search: { email, reset_token: result?.reset_token },
    })
  }

  return (
    <div className="rounded-2xl border border-slate-200/50 bg-white/90 p-8 shadow-[0_8px_32px_-4px_rgba(26,28,30,0.08)] backdrop-blur-xl md:p-10">
      <div className="mb-8">
        <h2 className="mb-2 text-3xl font-bold tracking-tight text-slate-900">{content.title}</h2>
        <p className="text-slate-500">
          {content.subtitle} Mã đã được gửi tới <span className="font-semibold text-slate-700">{email}</span>.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6" aria-describedby="otp-help">
        <FieldGroup>
          <Field data-invalid={Boolean(error)}>
            <FieldLabel htmlFor="otp-0">Mã OTP (6 số)</FieldLabel>
            <div className="mt-2 grid grid-cols-6 gap-2">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  ref={(node) => {
                    inputRefs.current[index] = node
                  }}
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete="one-time-code"
                  maxLength={1}
                  value={digit}
                  onChange={(event) => handleChange(index, event.target.value)}
                  onKeyDown={(event) => handleKeyDown(index, event)}
                  onPaste={handlePaste}
                  disabled={
                    verifyOtpMutation.isPending || sendOtpMutation.isPending
                  }
                  className="h-12 rounded-md border border-input bg-background text-center text-lg font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label={`OTP digit ${index + 1}`}
                  aria-invalid={Boolean(error)}
                />
              ))}
            </div>
            <p id="otp-help" className="mt-2 text-xs text-slate-500">
              Mã OTP có hiệu lực trong 5 phút.
            </p>
            {error && <FieldError errors={[{ message: error }]} />}
          </Field>

          {successMessage ? (
            <div className="flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              <CheckCircle2Icon className="size-4" />
              {successMessage}
            </div>
          ) : null}

          <Button
            type="submit"
            className="mt-2 flex w-full items-center justify-center gap-2 font-bold text-white shadow-lg transition-all hover:opacity-95 active:scale-[0.98]"
            disabled={
              !isOtpComplete ||
              verifyOtpMutation.isPending ||
              sendOtpMutation.isPending
            }
          >
            {verifyOtpMutation.isPending ? (
              <>
                <LoaderCircleIcon className="size-5 animate-spin" />
                Đang xác thực...
              </>
            ) : (
              'Xác thực OTP'
            )}
          </Button>

          <Button
            type="button"
            variant="outline"
            className="flex w-full items-center justify-center gap-2"
            onClick={handleResendOtp}
            disabled={
              isResending ||
              verifyOtpMutation.isPending ||
              sendOtpMutation.isPending
            }
          >
            {isResending ? (
              <>
                <LoaderCircleIcon className="size-4 animate-spin" />
                Đang gửi lại mã...
              </>
            ) : (
              <>
                <RefreshCwIcon className="size-4" />
                Gửi lại OTP
              </>
            )}
          </Button>
        </FieldGroup>
      </form>

      <p className="mt-10 text-center text-sm font-medium text-slate-500">
        Muốn dùng email khác?{' '}
        <Link to={flow === 'register' ? '/register' : '/forgot-password'} className="font-bold text-blue-700 hover:underline">
          Quay lại
        </Link>
      </p>
    </div>
  )
}
