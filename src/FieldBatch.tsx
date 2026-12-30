import { createPattern } from './patterns/Pattern'
import { FieldBatchView } from './patterns/views/FieldBatch'

export type { FieldBatchProps } from './patterns/views/FieldBatch'

/** Batch operation / On-site service. */
export const FieldBatch = createPattern(FieldBatchView)
