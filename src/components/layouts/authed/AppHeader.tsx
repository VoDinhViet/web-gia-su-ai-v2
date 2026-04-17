import { Bell, Command, Search } from 'lucide-react'
import ProfileDropdown from '#/components/layouts/authed/DropdownProfile'
import { ThemeToggle } from '#/components/layouts/authed/ThemeToggle'
import type { Profile } from '#/features/auth'
import { Kbd } from '#/components/ui/kbd'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '#/components/ui/input-group'
import { useSidebar } from '#/components/ui/sidebar'
import { Button } from '#/components/ui/button'
import { IconMenuDeep } from '@tabler/icons-react'

interface AppHeaderProps {
  profile?: Profile
}

export function AppHeader({ profile }: AppHeaderProps) {
  const { toggleSidebar } = useSidebar()


  return (
    <header className="sticky top-0 z-40 w-full bg-background border-b">
      <div className="flex h-16 items-center justify-between px-4 md:px-6 lg:px-10 gap-8 text-foreground">
        <div className="flex items-center gap-4 shrink-0">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleSidebar}
            className="-ml-2 h-10 w-10 text-muted-foreground hover:text-primary transition-all active:scale-95"
          >
            <IconMenuDeep className="size-5" />
          </Button>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl hidden md:block">
          <InputGroup>
            <InputGroupAddon align="inline-start">
              <Search className="size-4" />
            </InputGroupAddon>

            <InputGroupInput placeholder="Search or type command..." />

            <InputGroupAddon align="inline-end">
              <Kbd>
                <Command className="size-3" />
                <span>K</span>
              </Kbd>
            </InputGroupAddon>
          </InputGroup>
        </div>

        <div className="flex items-center gap-2 md:gap-4 shrink-0">
          <ThemeToggle />

          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="relative h-10 w-10 text-muted-foreground hover:text-primary transition-all active:scale-95 border"
          >
            <div className="absolute top-2.5 right-2.5 size-2 bg-orange-500 rounded-full border-2 border-background" />
            <Bell className="size-5" />
          </Button>

          <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-800 mx-1 hidden sm:block" />

          {/* User Profile */}
          <ProfileDropdown profile={profile} />
        </div>
      </div>
    </header>
  )
}
