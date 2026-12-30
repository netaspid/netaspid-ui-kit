import { createPattern } from './patterns/Pattern'
import { TablePairView } from './patterns/views/TablePair'

export type { TablePairProps } from './patterns/views/TablePair'

/** Record comparison / Restaurant. */
export const TablePair = createPattern(TablePairView)
