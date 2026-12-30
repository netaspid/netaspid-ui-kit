import { createPattern } from './patterns/Pattern'
import { SupplyBatchView } from './patterns/views/SupplyBatch'

export type { SupplyBatchProps } from './patterns/views/SupplyBatch'

/** Batch operation / Procurement. */
export const SupplyBatch = createPattern(SupplyBatchView)
