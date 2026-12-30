import { createPattern } from './patterns/Pattern'
import { UnitChartView } from './patterns/views/UnitChart'

export type { UnitChartProps } from './patterns/views/UnitChart'

/** A piece diagram. */
export const UnitChart = createPattern(UnitChartView)
