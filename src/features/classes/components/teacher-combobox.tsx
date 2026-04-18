import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { CheckIcon, ChevronsUpDownIcon, UserIcon } from 'lucide-react'

import { Button } from '#/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '#/components/ui/command'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '#/components/ui/popover'
import { usersQueryOptions } from '#/features/users/server-fns/users-query-options'
import { UserRole } from '#/features/users/types/user.types'
import { cn } from '#/lib/utils'

interface TeacherComboboxProps {
  value?: string
  onChange: (value: string) => void
  isInvalid?: boolean
  disabled?: boolean
}

export function TeacherCombobox({
  value,
  onChange,
  isInvalid,
  disabled,
}: TeacherComboboxProps) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300)
    return () => clearTimeout(timer)
  }, [search])

  const { data: teachersData, isLoading } = useQuery({
    ...usersQueryOptions({
      role: UserRole.TEACHER,
      size: 100,
      page: 1,
      ...(debouncedSearch && { search: debouncedSearch }),
    }),
  })

  const teachers = teachersData?.users ?? []
  const selectedTeacher = teachers.find((t) => t.user_id === value)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-invalid={isInvalid}
          disabled={isLoading || disabled}
          className={cn(
            'w-full justify-between font-normal',
            !value && 'text-muted-foreground'
          )}
        >
          {isLoading ? (
            'Đang tải danh sách...'
          ) : selectedTeacher ? (
            <span className="flex items-center gap-2">
              <UserIcon className="size-3.5" />
              {selectedTeacher.full_name}
            </span>
          ) : (
            'Tìm và chọn giáo viên...'
          )}
          <ChevronsUpDownIcon className="ml-2 size-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[--radix-popover-trigger-width] p-0"
        align="start"
      >
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Tìm theo tên hoặc email..."
            value={search}
            onValueChange={setSearch}
          />
          <CommandList>
            <CommandEmpty>Không tìm thấy giáo viên.</CommandEmpty>
            <CommandGroup>
              {teachers.map((teacher) => (
                <CommandItem
                  key={teacher.user_id}
                  value={`${teacher.full_name} ${teacher.email}`}
                  onSelect={() => {
                    onChange(teacher.user_id)
                    setOpen(false)
                  }}
                >
                  <div className="flex items-center gap-2">
                    <div className="flex size-6 items-center justify-center rounded-full bg-muted">
                      <UserIcon className="size-3" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm">{teacher.full_name}</span>
                      <span className="text-[10px] text-muted-foreground">
                        {teacher.email}
                      </span>
                    </div>
                  </div>
                  <CheckIcon
                    className={cn(
                      'ml-auto size-4',
                      value === teacher.user_id ? 'opacity-100' : 'opacity-0'
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
