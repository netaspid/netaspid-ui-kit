import { createPattern } from './patterns/Pattern'
import { MeetResourceTimelineView } from './patterns/views/MeetResourceTimeline'

export type { MeetResourceTimelineProps } from './patterns/views/MeetResourceTimeline'

/** Timeline / Negotiating. */
export const MeetResourceTimeline = createPattern(MeetResourceTimelineView)
