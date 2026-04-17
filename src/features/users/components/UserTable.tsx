import { flexRender, useReactTable, getCoreRowModel } from '@tanstack/react-table'
import { cn } from '#/lib/utils'
import type { ColumnDef } from '@tanstack/react-table'
import { DataTablePagination } from '#/components/ui/data-table-pagination'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '#/components/ui/table'

import type { PaginationMeta } from '#/lib/api.types'

interface UserTableProps<TData> {
  data: TData[]
  columns: ColumnDef<TData, any>[]
  meta: PaginationMeta
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
  isPending?: boolean
}

export function UserTable<TData>({ 
  data, 
  columns, 
  meta,
  onPageChange,
  onPageSizeChange,
  isPending
}: UserTableProps<TData>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    pageCount: meta.total_pages,
    state: {
      pagination: {
        pageIndex: meta.current_page - 1,
        pageSize: meta.page_size,
      },
    },
  })

  const totalRecords = meta.total_items

  return (
    <>
      <div className={cn(
        "overflow-x-auto transition-opacity duration-200",
        isPending ? "opacity-50 pointer-events-none" : "opacity-100"
      )}>
        <Table>
          <TableHeader className="bg-muted/50">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="border-b border-border hover:bg-transparent">
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="h-auto p-5 text-xs font-bold uppercase tracking-wider text-muted-foreground"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className="divide-y divide-border">
            {table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                className="group transition-colors border-none hover:bg-muted/50"
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className="p-5">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
            {table.getRowModel().rows.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={table.getAllColumns().length}
                  className="h-40 text-center text-muted-foreground"
                >
                  Không tìm thấy thành viên nào.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="border-t px-5">
        <DataTablePagination 
          table={table}
          totalRecords={totalRecords}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
          pageSizeOptions={[10, 20, 50, 100]}
        />
      </div>
    </>
  )
}
