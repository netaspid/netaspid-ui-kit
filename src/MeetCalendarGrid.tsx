import { createPattern } from './patterns/Pattern'
import { MeetCalendarGridView } from './patterns/views/MeetCalendarGrid'

export type { MeetCalendarGridProps } from './patterns/views/MeetCalendarGrid'

/** Calendar / Negotiating. */
export const MeetCalendarGrid = createPattern(MeetCalendarGridView)
