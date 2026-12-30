import { createPattern } from './patterns/Pattern'
import { LeakDetectorView } from './patterns/views/LeakDetector'

export type { LeakDetectorProps } from './patterns/views/LeakDetector'

/** Leak sensors. */
export const LeakDetector = createPattern(LeakDetectorView)
