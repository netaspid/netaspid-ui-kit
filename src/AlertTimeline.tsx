import { createPattern } from './patterns/Pattern'
import { AlertTimelineView } from './patterns/views/AlertTimeline'

export type { AlertTimelineProps } from './patterns/views/AlertTimeline'

/** The history of the operation. */
export const AlertTimeline = createPattern(AlertTimelineView)
