import { createPattern } from './patterns/Pattern'
import { BuildBatchView } from './patterns/views/BuildBatch'

export type { BuildBatchProps } from './patterns/views/BuildBatch'

/** Batch operation / Assembling systems. */
export const BuildBatch = createPattern(BuildBatchView)
