import { createPattern } from './patterns/Pattern'
import { SolarMetricView } from './patterns/views/SolarMetric'

export type { SolarMetricProps } from './patterns/views/SolarMetric'

/** Period indicator / Solar power. */
export const SolarMetric = createPattern(SolarMetricView)
