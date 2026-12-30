import { createPattern } from './patterns/Pattern'
import { CloudBatchView } from './patterns/views/CloudBatch'

export type { CloudBatchProps } from './patterns/views/CloudBatch'

/** Batch operation / Cloud resources. */
export const CloudBatch = createPattern(CloudBatchView)
