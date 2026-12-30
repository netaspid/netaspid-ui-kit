import { createPattern } from './patterns/Pattern'
import { GrantMetricView } from './patterns/views/GrantMetric'

export type { GrantMetricProps } from './patterns/views/GrantMetric'

/** Period indicator / Grants. */
export const GrantMetric = createPattern(GrantMetricView)
