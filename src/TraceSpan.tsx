import { createPattern } from './patterns/Pattern'
import { TraceSpanView } from './patterns/views/TraceSpan'

export type { TraceSpanProps } from './patterns/views/TraceSpan'

/** Comparing challenges. */
export const TraceSpan = createPattern(TraceSpanView)
