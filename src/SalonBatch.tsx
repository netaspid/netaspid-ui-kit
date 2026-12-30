import { createPattern } from './patterns/Pattern'
import { SalonBatchView } from './patterns/views/SalonBatch'

export type { SalonBatchProps } from './patterns/views/SalonBatch'

/** Batch operation / Salons and services. */
export const SalonBatch = createPattern(SalonBatchView)
