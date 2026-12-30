import { createPattern } from './patterns/Pattern'
import { ControlChartView } from './patterns/views/ControlChart'

export type { ControlChartProps } from './patterns/views/ControlChart'

/** Borders of control. */
export const ControlChart = createPattern(ControlChartView)
