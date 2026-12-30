import { createPattern } from './patterns/Pattern'
import { EstateMetricView } from './patterns/views/EstateMetric'

export type { EstateMetricProps } from './patterns/views/EstateMetric'

/** Period indicator / Real estate. */
export const EstateMetric = createPattern(EstateMetricView)
