import { createPattern } from './patterns/Pattern'
import { ParetoChartView } from './patterns/views/ParetoChart'

export type { ParetoChartProps } from './patterns/views/ParetoChart'

/** Accumulative share. */
export const ParetoChart = createPattern(ParetoChartView)
