import { createPattern } from './patterns/Pattern'
import { DatasetBatchView } from './patterns/views/DatasetBatch'

export type { DatasetBatchProps } from './patterns/views/DatasetBatch'

/** Batch operation / Data markup. */
export const DatasetBatch = createPattern(DatasetBatchView)
