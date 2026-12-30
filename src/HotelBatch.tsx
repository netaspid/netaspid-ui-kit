import { createPattern } from './patterns/Pattern'
import { HotelBatchView } from './patterns/views/HotelBatch'

export type { HotelBatchProps } from './patterns/views/HotelBatch'

/** Batch operation / Hotels. */
export const HotelBatch = createPattern(HotelBatchView)
