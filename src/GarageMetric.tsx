import { createPattern } from './patterns/Pattern'
import { GarageMetricView } from './patterns/views/GarageMetric'

export type { GarageMetricProps } from './patterns/views/GarageMetric'

/** Period indicator / Autoservice. */
export const GarageMetric = createPattern(GarageMetricView)
