import { createPattern } from './patterns/Pattern'
import { TableSelectionTotalView } from './patterns/views/TableSelectionTotal'

export type { TableSelectionTotalProps } from './patterns/views/TableSelectionTotal'

/** Selection total / Restaurant. */
export const TableSelectionTotal = createPattern(TableSelectionTotalView)
