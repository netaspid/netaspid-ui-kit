import { createPattern } from './patterns/Pattern'
import { ParkingBatchView } from './patterns/views/ParkingBatch'

export type { ParkingBatchProps } from './patterns/views/ParkingBatch'

/** Batch operation / Parking. */
export const ParkingBatch = createPattern(ParkingBatchView)
