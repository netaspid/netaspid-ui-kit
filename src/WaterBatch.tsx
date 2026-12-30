import { createPattern } from './patterns/Pattern'
import { WaterBatchView } from './patterns/views/WaterBatch'

export type { WaterBatchProps } from './patterns/views/WaterBatch'

/** Batch operation / Water supply. */
export const WaterBatch = createPattern(WaterBatchView)
