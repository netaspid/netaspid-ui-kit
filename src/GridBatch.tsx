import { createPattern } from './patterns/Pattern'
import { GridBatchView } from './patterns/views/GridBatch'

export type { GridBatchProps } from './patterns/views/GridBatch'

/** Batch operation / The power grid. */
export const GridBatch = createPattern(GridBatchView)
