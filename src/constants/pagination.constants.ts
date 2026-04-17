import type { PaginationMeta } from '#/lib/api.types'

export const DEFAULT_PAGINATION_META: PaginationMeta = {
  current_page: 1,
  page_size: 10,
  total_items: 0,
  total_pages: 0,
}
