import { createPattern } from './patterns/Pattern'
import { PitchBatchView } from './patterns/views/PitchBatch'

export type { PitchBatchProps } from './patterns/views/PitchBatch'

/** Batch operation / Advertising agency. */
export const PitchBatch = createPattern(PitchBatchView)
