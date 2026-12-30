import { createPattern } from './patterns/Pattern'
import { DateSegmentsView } from './patterns/views/DateSegments'

export type { DateSegmentsProps } from './patterns/views/DateSegments'

/** Parts of date. */
export const DateSegments = createPattern(DateSegmentsView)
