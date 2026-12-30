import { createPattern } from './patterns/Pattern'
import { FleetMetricView } from './patterns/views/FleetMetric'

export type { FleetMetricProps } from './patterns/views/FleetMetric'

/** Period indicator / Fleet management. */
export const FleetMetric = createPattern(FleetMetricView)
