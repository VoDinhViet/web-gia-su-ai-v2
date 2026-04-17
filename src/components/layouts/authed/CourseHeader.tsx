import { Bell, Search, ArrowLeft } from 'lucide-react'
import ProfileDropdown from '#/components/layouts/authed/DropdownProfile'
import { ThemeToggle } from '#/components/layouts/authed/ThemeToggle'
import type { Profile } from '#/features/auth'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '#/components/ui/input-group'
import { Button } from '#/components/ui/button'
import { Link } from '@tanstack/react-router'

interface CourseHeaderProps {
  profile?: Profile
}


export function CourseHeader({ profile }: CourseHeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-background backdrop-blur-md border-b">
      <div className="flex h-16 items-center justify-between px-4 md:px-6 lg:px-10 gap-8 text-foreground border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center gap-4 shrink-0">
          <Button
            variant="ghost"
            size="icon"
            asChild
            className="-ml-2 h-10 w-10 text-muted-foreground hover:text-primary transition-all active:scale-95"
          >
            <Link to="/courses">
              <ArrowLeft className="size-5" />
            </Link>
          </Button>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest leading-none mb-1">
              Khóa học
            </span>
            <span className="text-sm font-black text-foreground line-clamp-1 max-w-[200px]">
              Design System chuyên nghiệp
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md hidden md:block">
          <InputGroup>
            <InputGroupAddon align="inline-start">
              <Search className="size-4" />
            </InputGroupAddon>

            <InputGroupInput placeholder="Tìm kiếm trong bài học..." />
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
