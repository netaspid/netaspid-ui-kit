import { createPattern } from './patterns/Pattern'
import { HorizonChartView } from './patterns/views/HorizonChart'

export type { HorizonChartProps } from './patterns/views/HorizonChart'

/** Layer graph. */
export const HorizonChart = createPattern(HorizonChartView)
