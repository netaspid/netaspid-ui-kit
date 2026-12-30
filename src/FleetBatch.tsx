import { createPattern } from './patterns/Pattern'
import { FleetBatchView } from './patterns/views/FleetBatch'

export type { FleetBatchProps } from './patterns/views/FleetBatch'

/** Batch operation / Fleet management. */
export const FleetBatch = createPattern(FleetBatchView)
