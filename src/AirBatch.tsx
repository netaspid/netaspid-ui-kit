import { createPattern } from './patterns/Pattern'
import { AirBatchView } from './patterns/views/AirBatch'

export type { AirBatchProps } from './patterns/views/AirBatch'

/** Batch operation / Air quality. */
export const AirBatch = createPattern(AirBatchView)
