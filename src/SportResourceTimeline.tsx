import { createPattern } from './patterns/Pattern'
import { SportResourceTimelineView } from './patterns/views/SportResourceTimeline'

export type { SportResourceTimelineProps } from './patterns/views/SportResourceTimeline'

/** Timeline / Sports clubs. */
export const SportResourceTimeline = createPattern(SportResourceTimelineView)
