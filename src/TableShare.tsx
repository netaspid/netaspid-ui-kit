import { createPattern } from './patterns/Pattern'
import { TableShareView } from './patterns/views/TableShare'

export type { TableShareProps } from './patterns/views/TableShare'

/** Metric breakdown / Restaurant. */
export const TableShare = createPattern(TableShareView)
