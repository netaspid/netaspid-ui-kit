import { createPattern } from './patterns/Pattern'
import { PaginationView } from './patterns/views/Pagination'

export type { PaginationProps } from './patterns/views/Pagination'

/** Pagination. */
export const Pagination = createPattern(PaginationView)
