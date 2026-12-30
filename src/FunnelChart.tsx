import { createPattern } from './patterns/Pattern'
import { FunnelChartView } from './patterns/views/FunnelChart'

export type { FunnelChartProps } from './patterns/views/FunnelChart'

/** Funnel. */
export const FunnelChart = createPattern(FunnelChartView)
