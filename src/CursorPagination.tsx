import { createPattern } from './patterns/Pattern'
import { CursorPaginationView } from './patterns/views/CursorPagination'

export type { CursorPaginationProps } from './patterns/views/CursorPagination'

/** Issuance of cursors. */
export const CursorPagination = createPattern(CursorPaginationView)
