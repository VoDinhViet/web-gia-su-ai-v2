import type { ReactNode } from 'react'
import { useServerFn } from '@tanstack/react-start'
import {
  CirclePlusIcon,
  CircleUser,
  LogOutIcon,
  SettingsIcon,
} from 'lucide-react'

import { Avatar, AvatarFallback, AvatarImage } from '#/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '#/components/ui/dropdown-menu'
import { logout } from '#/features/auth'
import type { Profile } from '#/features/auth'

type Props = {
  profile?: Profile
  trigger?: ReactNode
  defaultOpen?: boolean
  align?: 'start' | 'center' | 'end'
}

function getInitials(name?: string | null) {
  if (!name) {
    return 'JD'
  }

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')

  return initials || 'JD'
}

const ProfileDropdown = ({
  profile,
  trigger,
  defaultOpen,
  align = 'end',
}: Props) => {
  const name = profile?.full_name ?? '-'
  const email = profile?.email ?? '-'
  const avatarUrl =
    profile?.avatar_url ??
    'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png'
  const initials = getInitials(name)
  const logoutFn = useServerFn(logout)

  const handleLogout = async () => {
    await logoutFn()
  }

  return (
    <DropdownMenu defaultOpen={defaultOpen}>
      <DropdownMenuTrigger asChild>
        {trigger ?? (
          <Avatar className="size-10 cursor-pointer transition-all hover:opacity-80 active:scale-95 shadow-sm border border-border/50">
            <AvatarImage src={avatarUrl} alt={name} className="object-cover" />
            <AvatarFallback className="bg-primary/5 text-primary text-xs font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-72 mt-2 p-1 bg-background border border-border/40 shadow-xl rounded-2xl overflow-hidden"
        align={align || 'end'}
      >
        <DropdownMenuLabel className="px-4 py-4 mb-1 flex flex-col gap-0.5">
          <span className="text-foreground text-[15px] font-bold leading-tight">
            {name}
          </span>
          <span className="text-muted-foreground text-[13px] font-normal font-sans">
            {email}
          </span>
        </DropdownMenuLabel>

        <DropdownMenuGroup className="px-2 pb-2">
          <DropdownMenuItem className="flex items-center gap-3.5 px-3 py-3 rounded-xl cursor-pointer group">
            <div className="text-muted-foreground group-focus:text-foreground">
              <CircleUser size={20} strokeWidth={1.5} />
            </div>
            <span className="font-bold text-[14.5px] text-foreground">Chỉnh sửa hồ sơ</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="flex items-center gap-3.5 px-3 py-3 rounded-xl cursor-pointer group">
            <div className="text-muted-foreground group-focus:text-foreground">
              <SettingsIcon size={20} strokeWidth={1.5} />
            </div>
            <span className="font-bold text-[14.5px] text-foreground">Cài đặt tài khoản</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="flex items-center gap-3.5 px-3 py-3 rounded-xl cursor-pointer group">
            <div className="text-muted-foreground group-focus:text-foreground">
              <CirclePlusIcon size={20} strokeWidth={1.5} />
            </div>
            <span className="font-bold text-[14.5px] text-foreground">Trung tâm hỗ trợ</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="bg-border/40 mx-3" />

        <div className="px-2 py-2">
          <DropdownMenuItem
            onSelect={handleLogout}
            className="flex items-center gap-3.5 px-3 py-3 rounded-xl cursor-pointer group"
          >
            <div className="text-muted-foreground group-focus:text-destructive">
              <LogOutIcon size={20} strokeWidth={1.5} />
            </div>
            <span className="font-bold text-[14.5px] text-foreground group-focus:text-destructive">
              Đăng xuất
            </span>
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default ProfileDropdown
