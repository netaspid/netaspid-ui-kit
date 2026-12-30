import { createPattern } from './patterns/Pattern'
import { PolicyMetricView } from './patterns/views/PolicyMetric'

export type { PolicyMetricProps } from './patterns/views/PolicyMetric'

/** Period indicator / Insurance. */
export const PolicyMetric = createPattern(PolicyMetricView)
