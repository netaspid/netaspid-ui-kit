import { createPattern } from './patterns/Pattern'
import { TimeRangeView } from './patterns/views/TimeRange'

export type { TimeRangeProps } from './patterns/views/TimeRange'

/** Time interval. */
export const TimeRange = createPattern(TimeRangeView)
