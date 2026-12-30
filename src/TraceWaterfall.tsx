import { createPattern } from './patterns/Pattern'
import { TraceWaterfallView } from './patterns/views/TraceWaterfall'

export type { TraceWaterfallProps } from './patterns/views/TraceWaterfall'

/** Tracing of the request. */
export const TraceWaterfall = createPattern(TraceWaterfallView)
