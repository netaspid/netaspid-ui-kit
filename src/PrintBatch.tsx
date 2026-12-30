import { createPattern } from './patterns/Pattern'
import { PrintBatchView } from './patterns/views/PrintBatch'

export type { PrintBatchProps } from './patterns/views/PrintBatch'

/** Batch operation / Printing. */
export const PrintBatch = createPattern(PrintBatchView)
