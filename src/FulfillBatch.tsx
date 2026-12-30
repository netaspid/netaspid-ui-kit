import { createPattern } from './patterns/Pattern'
import { FulfillBatchView } from './patterns/views/FulfillBatch'

export type { FulfillBatchProps } from './patterns/views/FulfillBatch'

/** Batch operation / Warehouse and equipment. */
export const FulfillBatch = createPattern(FulfillBatchView)
