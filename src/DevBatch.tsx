import { createPattern } from './patterns/Pattern'
import { DevBatchView } from './patterns/views/DevBatch'

export type { DevBatchProps } from './patterns/views/DevBatch'

/** Batch operation / Development of software. */
export const DevBatch = createPattern(DevBatchView)
