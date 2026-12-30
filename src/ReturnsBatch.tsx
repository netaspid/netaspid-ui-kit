import { createPattern } from './patterns/Pattern'
import { ReturnsBatchView } from './patterns/views/ReturnsBatch'

export type { ReturnsBatchProps } from './patterns/views/ReturnsBatch'

/** Batch operation / Reverse logistics. */
export const ReturnsBatch = createPattern(ReturnsBatchView)
