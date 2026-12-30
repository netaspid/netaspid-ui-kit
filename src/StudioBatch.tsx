import { createPattern } from './patterns/Pattern'
import { StudioBatchView } from './patterns/views/StudioBatch'

export type { StudioBatchProps } from './patterns/views/StudioBatch'

/** Batch operation / Photo studios. */
export const StudioBatch = createPattern(StudioBatchView)
