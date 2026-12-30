import { createPattern } from './patterns/Pattern'
import { PitchMetricView } from './patterns/views/PitchMetric'

export type { PitchMetricProps } from './patterns/views/PitchMetric'

/** Period indicator / Advertising agency. */
export const PitchMetric = createPattern(PitchMetricView)
