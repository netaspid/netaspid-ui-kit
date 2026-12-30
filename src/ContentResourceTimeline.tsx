import { createPattern } from './patterns/Pattern'
import { ContentResourceTimelineView } from './patterns/views/ContentResourceTimeline'

export type { ContentResourceTimelineProps } from './patterns/views/ContentResourceTimeline'

/** Deadline / Editorial. */
export const ContentResourceTimeline = createPattern(ContentResourceTimelineView)
