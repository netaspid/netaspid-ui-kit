import { createPattern } from './patterns/Pattern'
import { DotPaginationView } from './patterns/views/DotPagination'

export type { DotPaginationProps } from './patterns/views/DotPagination'

/** Carousel points. */
export const DotPagination = createPattern(DotPaginationView)
