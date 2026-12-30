import { createPattern } from './patterns/Pattern'
import { CellHistoryView } from './patterns/views/CellHistory'

export type { CellHistoryProps } from './patterns/views/CellHistory'

/** History of significance. */
export const CellHistory = createPattern(CellHistoryView)
