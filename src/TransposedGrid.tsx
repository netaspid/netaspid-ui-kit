import { createPattern } from './patterns/Pattern'
import { TransposedGridView } from './patterns/views/TransposedGrid'

export type { TransposedGridProps } from './patterns/views/TransposedGrid'

/** Fields vertically. */
export const TransposedGrid = createPattern(TransposedGridView)
