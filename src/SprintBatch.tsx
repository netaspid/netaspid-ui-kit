import { createPattern } from './patterns/Pattern'
import { SprintBatchView } from './patterns/views/SprintBatch'

export type { SprintBatchProps } from './patterns/views/SprintBatch'

/** Batch operation / Team resources. */
export const SprintBatch = createPattern(SprintBatchView)
