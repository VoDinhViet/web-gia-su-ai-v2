import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  MdOutlineEdit,
  MdOutlineLock,
  MdOutlineMoreVert,
  MdOutlineSwapHoriz,
} from 'react-icons/md'
import { toast } from 'sonner'

import { Button } from '#/components/ui/button'
import { switchRole } from '#/features/users/server-fns/switch-role.server-fn'
import { UserRole, type User } from '#/features/users/types/user.types'

interface UserTableActionsProps {
  user: User
}

export function UserTableActions({ user }: UserTableActionsProps) {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: switchRole,
    onSuccess: () => {
      toast.success('Đã chuyển vai trò thành công')
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
    onError: (error: Error) => {
      toast.error(error.message)
    },
  })

  const handleSwitchRole = () => {
    const nextRole =
      user.role === UserRole.STUDENT ? UserRole.TEACHER : UserRole.STUDENT
    console.log(nextRole)
    mutation.mutate({ data: { role: nextRole } })
  }

  return (
    <div className="flex justify-end space-x-1">
      <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9 text-muted-foreground hover:bg-blue-500/10 hover:text-blue-600"
        onClick={handleSwitchRole}
        disabled={mutation.isPending}
        title="Chuyển đổi vai trò"
      >
        <MdOutlineSwapHoriz className="size-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9 text-muted-foreground hover:bg-primary/10 hover:text-primary"
      >
        <MdOutlineEdit className="size-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
      >
        <MdOutlineLock className="size-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9 text-muted-foreground hover:bg-muted"
      >
        <MdOutlineMoreVert className="size-4" />
      </Button>
    </div>
  )
}
