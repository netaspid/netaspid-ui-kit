import { createPattern } from './patterns/Pattern'
import { GanttChartView } from './patterns/views/GanttChart'

export type { GanttChartProps } from './patterns/views/GanttChart'

/** Gantt chart. */
export const GanttChart = createPattern(GanttChartView)
