import { createPattern } from './patterns/Pattern'
import { HistogramView } from './patterns/views/Histogram'

export type { HistogramProps } from './patterns/views/Histogram'

/** Histogram. */
export const Histogram = createPattern(HistogramView)
