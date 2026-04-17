export type PaginationMeta = {
  total_items: number
  total_pages: number
  current_page: number
  page_size: number
}

export type PaginatedResponse<TItem, TKey extends string = 'items'> = {
  [K in TKey]: TItem[]
} & {
  meta: PaginationMeta
}
