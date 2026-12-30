import { createPattern } from './patterns/Pattern'
import { TimelineView } from './patterns/views/Timeline'

export type { TimelineProps } from './patterns/views/Timeline'

/** Timeline of the project. */
export const Timeline = createPattern(TimelineView)
