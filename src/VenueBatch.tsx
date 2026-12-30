import { createPattern } from './patterns/Pattern'
import { VenueBatchView } from './patterns/views/VenueBatch'

export type { VenueBatchProps } from './patterns/views/VenueBatch'

/** Batch operation / Tickets and events. */
export const VenueBatch = createPattern(VenueBatchView)
