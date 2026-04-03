import { SidebarTrigger } from '#/components/ui/sidebar'
import { Bell } from 'lucide-react'
import ProfileDropdown from '#/components/layouts/authed/DropdownProfile'
import type { Profile } from '#/features/auth'

interface AppHeaderProps {
  profile: Profile | null
}

export function AppHeader({ profile }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-sidebar border-b border-border/40">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <SidebarTrigger className="-ml-2 h-9 w-9 text-zinc-500 hover:text-primary transition-colors" />
        </div>

        <div className="flex items-center gap-5">
          {/* Tạm ẩn ThemeToggle như yêu cầu */}
          {/* <ThemeToggle /> */}

          <div className="relative cursor-pointer group">
            <div className="absolute top-0.5 right-0.5 size-2 bg-red-500 rounded-full border-2 border-background" />
            <Bell className="size-5 text-zinc-400 group-hover:text-zinc-600 transition-colors" />
          </div>

          <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800" />

          <ProfileDropdown profile={profile} />
        </div>
      </div>
    </header>
  )
}
