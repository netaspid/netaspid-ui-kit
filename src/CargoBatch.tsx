import { createPattern } from './patterns/Pattern'
import { CargoBatchView } from './patterns/views/CargoBatch'

export type { CargoBatchProps } from './patterns/views/CargoBatch'

/** Batch operation / Transportation. */
export const CargoBatch = createPattern(CargoBatchView)
