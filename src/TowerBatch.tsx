import { createPattern } from './patterns/Pattern'
import { TowerBatchView } from './patterns/views/TowerBatch'

export type { TowerBatchProps } from './patterns/views/TowerBatch'

/** Batch operation / Telecom. */
export const TowerBatch = createPattern(TowerBatchView)
