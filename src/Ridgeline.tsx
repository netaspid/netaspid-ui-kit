import { createPattern } from './patterns/Pattern'
import { RidgelineView } from './patterns/views/Ridgeline'

export type { RidgelineProps } from './patterns/views/Ridgeline'

/** Row distributions. */
export const Ridgeline = createPattern(RidgelineView)
