import { createPattern } from './patterns/Pattern'
import { HotelResourceTimelineView } from './patterns/views/HotelResourceTimeline'

export type { HotelResourceTimelineProps } from './patterns/views/HotelResourceTimeline'

/** Timeline / Hotels. */
export const HotelResourceTimeline = createPattern(HotelResourceTimelineView)
