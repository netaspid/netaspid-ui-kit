import { createPattern } from './patterns/Pattern'
import { SportMetricView } from './patterns/views/SportMetric'

export type { SportMetricProps } from './patterns/views/SportMetric'

/** Period indicator / Sports clubs. */
export const SportMetric = createPattern(SportMetricView)
