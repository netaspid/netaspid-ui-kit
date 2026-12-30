import { createPattern } from './patterns/Pattern'
import { AgroBatchView } from './patterns/views/AgroBatch'

export type { AgroBatchProps } from './patterns/views/AgroBatch'

/** Batch operation / Greenhouses. */
export const AgroBatch = createPattern(AgroBatchView)
