import { createPattern } from './patterns/Pattern'
import { TableResourceTimelineView } from './patterns/views/TableResourceTimeline'

export type { TableResourceTimelineProps } from './patterns/views/TableResourceTimeline'

/** Timeline / Restaurant. */
export const TableResourceTimeline = createPattern(TableResourceTimelineView)
