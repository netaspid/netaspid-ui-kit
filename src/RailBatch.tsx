import { createPattern } from './patterns/Pattern'
import { RailBatchView } from './patterns/views/RailBatch'

export type { RailBatchProps } from './patterns/views/RailBatch'

/** Batch operation / The railway. */
export const RailBatch = createPattern(RailBatchView)
