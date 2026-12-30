import { createPattern } from './patterns/Pattern'
import { SlopeChartView } from './patterns/views/SlopeChart'

export type { SlopeChartProps } from './patterns/views/SlopeChart'

/** Changing positions. */
export const SlopeChart = createPattern(SlopeChartView)
