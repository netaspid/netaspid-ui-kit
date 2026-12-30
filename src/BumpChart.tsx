import { createPattern } from './patterns/Pattern'
import { BumpChartView } from './patterns/views/BumpChart'

export type { BumpChartProps } from './patterns/views/BumpChart'

/** Change in rating. */
export const BumpChart = createPattern(BumpChartView)
