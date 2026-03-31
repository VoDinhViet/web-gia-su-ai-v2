import * as React from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import {
  EyeIcon,
  EyeOffIcon,
  GraduationCapIcon,
  LoaderCircleIcon,
  CheckCircle2Icon,
} from 'lucide-react'
import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import { Separator } from '#/components/ui/separator'
import { Checkbox } from '#/components/ui/checkbox'
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from '#/components/ui/field'
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupButton,
} from '#/components/ui/input-group'

export const Route = createFileRoute('/login')({
  component: LoginPage,
})

function LoginPage() {
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [showPassword, setShowPassword] = React.useState(false)
  const [rememberMe, setRememberMe] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)
  const [errors, setErrors] = React.useState<{
    email?: string
    password?: string
  }>({})

  function validate() {
    const newErrors: { email?: string; password?: string } = {}
    if (!email) {
      newErrors.email = 'Vui lòng nhập email.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Email không hợp lệ.'
    }
    if (!password) {
      newErrors.password = 'Vui lòng nhập mật khẩu.'
    } else if (password.length < 6) {
      newErrors.password = 'Mật khẩu phải có ít nhất 6 ký tự.'
    }
    return newErrors
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setErrors({})
    setIsLoading(true)
    // Simulate API call focus
    await new Promise((r) => setTimeout(r, 1500))
    setIsLoading(false)
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Left Column: Branding / Glassmorphism Aesthetic */}
      <div className="relative hidden w-full flex-col bg-zinc-950 p-10 lg:flex lg:w-1/2 xl:w-[50%]">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Subtle gradient shapes (Glassmorphism glow effects) */}
          <div className="absolute -left-[20%] -top-[10%] h-[50%] w-[60%] rounded-full bg-blue-600/30 blur-[120px]" />
          <div className="absolute -bottom-[20%] -right-[10%] h-[60%] w-[50%] rounded-full bg-indigo-600/20 blur-[100px]" />
          <div className="absolute left-[20%] top-[30%] h-[40%] w-[40%] rounded-full bg-orange-500/10 blur-[100px]" />

          {/* Grid pattern overlay (SaaS aesthetics) */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        </div>

        {/* Content over background */}
        <div className="relative z-10 flex h-full flex-col justify-between text-zinc-100">
          <div className="flex items-center gap-3 font-medium">
            <div className="flex size-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
              <GraduationCapIcon className="size-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight">Gia Sư AI</span>
          </div>

          <div className="mt-auto mb-16 max-w-lg">
            <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Nền tảng học tập thông minh kiến tạo tương lai
            </h2>
            <p className="mt-5 text-base tracking-wide text-zinc-400">
              Đồng hành cùng hàng triệu học sinh trên hành trình chinh phục tri thức với công nghệ AI cá nhân hoá lộ trình học tập hiệu quả nhất.
            </p>

            <div className="mt-10 flex flex-col gap-4">
              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckCircle2Icon className="size-5 text-blue-500" />
                <span>Lớp học tương tác 1 kèm 1 với AI</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckCircle2Icon className="size-5 text-blue-500" />
                <span>Kho tài liệu phong phú, bám sát SGK</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckCircle2Icon className="size-5 text-blue-500" />
                <span>Chấm điểm và giải thích chi tiết từng bước</span>
              </div>
            </div>
          </div>

          <div className="text-sm text-zinc-500">
            © 2026 Gia Sư AI. All rights reserved.
          </div>
        </div>
      </div>

      {/* Right Column: Minimalist Form */}
      <div className="flex w-full items-center justify-center p-6 sm:p-12 lg:w-1/2 xl:w-[50%]">
        <div className="mx-auto flex w-full max-w-[380px] flex-col justify-center gap-8">
          
          {/* Header Mobile Only Logo */}
          <div className="flex flex-col gap-2 text-center lg:text-left">
            <div className="mb-4 flex justify-center lg:hidden">
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md">
                <GraduationCapIcon className="size-6" />
              </div>
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">Chào mừng lại</h1>
            <p className="text-sm text-muted-foreground">
              Nhập email và mật khẩu của bạn để đăng nhập
            </p>
          </div>

          {/* Login Form using internal shadcn components */}
          <form id="login-form" onSubmit={handleSubmit} noValidate>
            <FieldGroup>
              
              {/* Email Field */}
              <Field data-invalid={!!errors.email}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  autoFocus
                  className="transition-colors duration-200"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                  }}
                  aria-invalid={!!errors.email}
                  disabled={isLoading}
                />
                <FieldError errors={[{ message: errors.email }]} />
              </Field>

              {/* Password Field */}
              <Field data-invalid={!!errors.password}>
                <div className="flex items-center justify-between w-full">
                  <FieldLabel htmlFor="password">Mật khẩu</FieldLabel>
                  <Link
                    to="/"
                    className="text-xs font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Quên mật khẩu?
                  </Link>
                </div>
                
                <InputGroup>
                  <InputGroupInput
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="transition-colors duration-200"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (errors.password)
                        setErrors((prev) => ({ ...prev, password: undefined }))
                    }}
                    aria-invalid={!!errors.password}
                    disabled={isLoading}
                  />
                  <InputGroupAddon align="inline-end">
                     <InputGroupButton
                       size="icon-sm"
                       variant="ghost"
                       onClick={() => setShowPassword((v) => !v)}
                       aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                       disabled={isLoading}
                     >
                       {showPassword ? (
                         <EyeOffIcon className="size-4" />
                       ) : (
                         <EyeIcon className="size-4" />
                       )}
                     </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
                
                <FieldError errors={[{ message: errors.password }]} />
              </Field>

              {/* Remember me */}
              <Field orientation="horizontal" className="mt-1 items-center">
                <Checkbox
                  id="remember-me"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked === true)}
                  disabled={isLoading}
                  className="cursor-pointer"
                />
                <FieldLabel
                  htmlFor="remember-me"
                  className="cursor-pointer font-normal text-muted-foreground"
                >
                  Ghi nhớ tôi trên thiết bị này
                </FieldLabel>
              </Field>

              {/* Submit Button */}
              <Button
                id="login-submit"
                type="submit"
                form="login-form"
                disabled={isLoading}
              >
                {isLoading && (
                  <LoaderCircleIcon
                    data-icon="inline-start"
                    className="mr-2 size-4 animate-spin"
                  />
                )}
                {isLoading ? 'Đang xác thực...' : 'Đăng nhập'}
              </Button>
            </FieldGroup>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="text-xs uppercase text-muted-foreground">
              Hoặc tiếp tục với
            </span>
            <Separator className="flex-1" />
          </div>

          {/* Social Login */}
          <Button
            id="login-google"
            variant="outline"
            className="w-full transition-colors duration-200 cursor-pointer"
            disabled={isLoading}
          >
            <svg
              data-icon="inline-start"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="size-4 mr-2"
            >
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Google
          </Button>

          {/* Footer Text */}
          <p className="text-center text-sm text-muted-foreground">
            Bạn chưa có tài khoản?{' '}
            <Link
              to="/"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Đăng ký ngay
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
