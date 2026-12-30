import { createPattern } from './patterns/Pattern'
import { DepthChartView } from './patterns/views/DepthChart'

export type { DepthChartProps } from './patterns/views/DepthChart'

/** A glass of applications. */
export const DepthChart = createPattern(DepthChartView)
