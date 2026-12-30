import { createPattern } from './patterns/Pattern'
import { TableBatchView } from './patterns/views/TableBatch'

export type { TableBatchProps } from './patterns/views/TableBatch'

/** Batch operation / Restaurant. */
export const TableBatch = createPattern(TableBatchView)
