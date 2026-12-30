import { createPattern } from './patterns/Pattern'
import { WorkshopBatchView } from './patterns/views/WorkshopBatch'

export type { WorkshopBatchProps } from './patterns/views/WorkshopBatch'

/** Batch operation / Production. */
export const WorkshopBatch = createPattern(WorkshopBatchView)
