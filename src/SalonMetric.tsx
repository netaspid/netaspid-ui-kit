import { createPattern } from './patterns/Pattern'
import { SalonMetricView } from './patterns/views/SalonMetric'

export type { SalonMetricProps } from './patterns/views/SalonMetric'

/** Period indicator / Salons and services. */
export const SalonMetric = createPattern(SalonMetricView)
