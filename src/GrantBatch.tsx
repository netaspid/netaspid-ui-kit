import { createPattern } from './patterns/Pattern'
import { GrantBatchView } from './patterns/views/GrantBatch'

export type { GrantBatchProps } from './patterns/views/GrantBatch'

/** Batch operation / Grants. */
export const GrantBatch = createPattern(GrantBatchView)
