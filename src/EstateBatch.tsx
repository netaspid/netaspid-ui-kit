import { createPattern } from './patterns/Pattern'
import { EstateBatchView } from './patterns/views/EstateBatch'

export type { EstateBatchProps } from './patterns/views/EstateBatch'

/** Batch operation / Real estate. */
export const EstateBatch = createPattern(EstateBatchView)
