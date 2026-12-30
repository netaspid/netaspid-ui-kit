import { createPattern } from './patterns/Pattern'
import { DesignBatchView } from './patterns/views/DesignBatch'

export type { DesignBatchProps } from './patterns/views/DesignBatch'

/** Batch operation / Designing. */
export const DesignBatch = createPattern(DesignBatchView)
