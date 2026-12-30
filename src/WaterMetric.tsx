import { createPattern } from './patterns/Pattern'
import { WaterMetricView } from './patterns/views/WaterMetric'

export type { WaterMetricProps } from './patterns/views/WaterMetric'

/** Period indicator / Water supply. */
export const WaterMetric = createPattern(WaterMetricView)
