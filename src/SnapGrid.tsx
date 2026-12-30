import { createPattern } from './patterns/Pattern'
import { SnapGridView } from './patterns/views/SnapGrid'

export type { SnapGridProps } from './patterns/views/SnapGrid'

/** Grid binding. */
export const SnapGrid = createPattern(SnapGridView)
