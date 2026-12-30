import { createPattern } from './patterns/Pattern'
import { CompareTableView } from './patterns/views/CompareTable'

export type { CompareTableProps } from './patterns/views/CompareTable'

/** Comparison of objects. */
export const CompareTable = createPattern(CompareTableView)
