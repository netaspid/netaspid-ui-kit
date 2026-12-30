import { createPattern } from './patterns/Pattern'
import { SupportMetricView } from './patterns/views/SupportMetric'

export type { SupportMetricProps } from './patterns/views/SupportMetric'

/** Period indicator / Support. */
export const SupportMetric = createPattern(SupportMetricView)
