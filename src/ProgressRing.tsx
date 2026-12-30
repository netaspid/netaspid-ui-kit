import { createPattern } from './patterns/Pattern'
import { ProgressRingView } from './patterns/views/ProgressRing'

export type { ProgressRingProps } from './patterns/views/ProgressRing'

/** Ring progress. */
export const ProgressRing = createPattern(ProgressRingView)
