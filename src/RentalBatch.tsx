import { createPattern } from './patterns/Pattern'
import { RentalBatchView } from './patterns/views/RentalBatch'

export type { RentalBatchProps } from './patterns/views/RentalBatch'

/** Batch operation / Rental of equipment. */
export const RentalBatch = createPattern(RentalBatchView)
