import { createPattern } from './patterns/Pattern'
import { SparklineView } from './patterns/views/Sparkline'

export type { SparklineProps } from './patterns/views/Sparkline'

/** Micrography. */
export const Sparkline = createPattern(SparklineView)
