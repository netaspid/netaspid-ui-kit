import { createPattern } from './patterns/Pattern'
import { SportBatchView } from './patterns/views/SportBatch'

export type { SportBatchProps } from './patterns/views/SportBatch'

/** Batch operation / Sports clubs. */
export const SportBatch = createPattern(SportBatchView)
