import { createPattern } from './patterns/Pattern'
import { PolicyBatchView } from './patterns/views/PolicyBatch'

export type { PolicyBatchProps } from './patterns/views/PolicyBatch'

/** Batch operation / Insurance. */
export const PolicyBatch = createPattern(PolicyBatchView)
