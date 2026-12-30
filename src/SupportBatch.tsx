import { createPattern } from './patterns/Pattern'
import { SupportBatchView } from './patterns/views/SupportBatch'

export type { SupportBatchProps } from './patterns/views/SupportBatch'

/** Batch operation / Support. */
export const SupportBatch = createPattern(SupportBatchView)
