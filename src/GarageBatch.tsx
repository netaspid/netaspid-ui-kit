import { createPattern } from './patterns/Pattern'
import { GarageBatchView } from './patterns/views/GarageBatch'

export type { GarageBatchProps } from './patterns/views/GarageBatch'

/** Batch operation / Autoservice. */
export const GarageBatch = createPattern(GarageBatchView)
