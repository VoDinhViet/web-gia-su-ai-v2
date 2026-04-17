import { MdOutlineFilterList, MdOutlineSearch, MdOutlineClose } from 'react-icons/md'

import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'
import type { ClassLevel, ClassStatus } from '#/features/classes/types/class.types'

const STATUS_OPTIONS: { value: ClassStatus; label: string }[] = [
  { value: 'ongoing', label: 'Đang diễn ra' },
  { value: 'open', label: 'Đang mở' },
  { value: 'draft', label: 'Nháp' },
]

const LEVEL_OPTIONS: { value: ClassLevel; label: string }[] = [
  { value: 'grade-12', label: 'Lớp 12' },
  { value: 'grade-11', label: 'Lớp 11' },
  { value: 'grade-10', label: 'Lớp 10' },
  { value: 'grade-9', label: 'Lớp 9' },
  { value: 'grade-8', label: 'Lớp 8' },
  { value: 'grade-7', label: 'Lớp 7' },
  { value: 'grade-6', label: 'Lớp 6' },
]

const SUBJECT_OPTIONS = [
  { value: 'Toan hoc', label: 'Toán học' },
  { value: 'Ngu van', label: 'Ngữ văn' },
  { value: 'Tieng Anh', label: 'Tiếng Anh' },
]

export interface ClassesFilters {
  search: string
  status: ClassStatus | 'all'
  level: ClassLevel | 'all'
  subject: string
}

interface ClassesFilterProps {
  filters: ClassesFilters
  onFiltersChange: (filters: ClassesFilters) => void
}

export function ClassesFilter({
  filters,
  onFiltersChange,
}: ClassesFilterProps) {
  const hasActiveFilters =
    filters.search !== '' ||
    filters.status !== 'all' ||
    filters.level !== 'all' ||
    filters.subject !== 'all'

  const handleReset = () => {
    onFiltersChange({
      search: '',
      status: 'all',
      level: 'all',
      subject: 'all',
    })
  }

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="relative flex-1 bg-background">
        <MdOutlineSearch className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          id="classes-search"
          placeholder="Tìm kiếm lớp học..."
          value={filters.search}
          onChange={(e) =>
            onFiltersChange({ ...filters, search: e.target.value })
          }
          className="pl-10"
        />
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <MdOutlineFilterList className="size-4" />
          <span className="hidden text-xs font-semibold uppercase tracking-wider sm:inline">
            Lọc
          </span>
        </div>

        <Select
          value={filters.status}
          onValueChange={(value) =>
            onFiltersChange({
              ...filters,
              status: value as ClassStatus | 'all',
            })
          }
        >
          <SelectTrigger
            id="filter-status"
            className="w-[140px] bg-background"
          >
            <SelectValue placeholder="Trạng thái" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả</SelectItem>
            {STATUS_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.subject}
          onValueChange={(value) =>
            onFiltersChange({ ...filters, subject: value })
          }
        >
          <SelectTrigger
            id="filter-subject"
            className="w-[140px] bg-background"
          >
            <SelectValue placeholder="Môn học" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả</SelectItem>
            {SUBJECT_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.level}
          onValueChange={(value) =>
            onFiltersChange({
              ...filters,
              level: value as ClassLevel | 'all',
            })
          }
        >
          <SelectTrigger
            id="filter-level"
            className="w-[130px] bg-background"
          >
            <SelectValue placeholder="Khối" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả</SelectItem>
            {LEVEL_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="gap-1.5"
          >
            <MdOutlineClose className="size-3.5" />
            Xoá lọc
          </Button>
        )}
      </div>
    </div>
  )
}
