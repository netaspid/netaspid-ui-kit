import { createPattern } from './patterns/Pattern'
import { RepairBatchView } from './patterns/views/RepairBatch'

export type { RepairBatchProps } from './patterns/views/RepairBatch'

/** Batch operation / Repair of machinery. */
export const RepairBatch = createPattern(RepairBatchView)
