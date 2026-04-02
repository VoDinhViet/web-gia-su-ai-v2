import { Link } from '@tanstack/react-router'
import { Button } from '#/components/ui/button'

export function NotFound({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center space-y-4">
      <h2 className="text-2xl font-bold text-[#2b3437]">
        {children || 'Trang không tồn tại'}
      </h2>
      <p className="text-[#586064]">
        Trang bạn đang tìm kiếm không tồn tại hoặc đã bị gỡ bỏ.
      </p>
      <Button asChild className="mt-4">
        <Link to="/">Quay về trang chủ</Link>
      </Button>
    </div>
  )
}
