import { createPattern } from './patterns/Pattern'
import { CourierBatchView } from './patterns/views/CourierBatch'

export type { CourierBatchProps } from './patterns/views/CourierBatch'

/** Batch operation / Courier delivery. */
export const CourierBatch = createPattern(CourierBatchView)
