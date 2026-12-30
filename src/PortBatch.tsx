import { createPattern } from './patterns/Pattern'
import { PortBatchView } from './patterns/views/PortBatch'

export type { PortBatchProps } from './patterns/views/PortBatch'

/** Batch operation / Maritime logistics. */
export const PortBatch = createPattern(PortBatchView)
