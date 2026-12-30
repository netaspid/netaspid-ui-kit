import { createPattern } from './patterns/Pattern'
import { SwimlaneChartView } from './patterns/views/SwimlaneChart'

export type { SwimlaneChartProps } from './patterns/views/SwimlaneChart'

/** Parallel tracks. */
export const SwimlaneChart = createPattern(SwimlaneChartView)
