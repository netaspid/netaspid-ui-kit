import { createPattern } from './patterns/Pattern'
import { MoveBatchView } from './patterns/views/MoveBatch'

export type { MoveBatchProps } from './patterns/views/MoveBatch'

/** Batch operation / Relocations. */
export const MoveBatch = createPattern(MoveBatchView)
