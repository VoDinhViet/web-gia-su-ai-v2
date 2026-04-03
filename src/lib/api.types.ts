export type PaginationMeta = {
  limit: number
  currentPage: number
  nextPage: number | null
  previousPage: number | null
  totalRecords: number
  totalPages: number
}

export type PaginatedResponse<TItem> = {
  data: TItem[]
  pagination: PaginationMeta
}
