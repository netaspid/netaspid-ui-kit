import { createPattern } from './patterns/Pattern'
import { CalendarHeatmapView } from './patterns/views/CalendarHeatmap'

export type { CalendarHeatmapProps } from './patterns/views/CalendarHeatmap'

/** Calendar activity. */
export const CalendarHeatmap = createPattern(CalendarHeatmapView)
