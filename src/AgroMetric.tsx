import { createPattern } from './patterns/Pattern'
import { AgroMetricView } from './patterns/views/AgroMetric'

export type { AgroMetricProps } from './patterns/views/AgroMetric'

/** Period indicator / Greenhouses. */
export const AgroMetric = createPattern(AgroMetricView)
