import { createPattern } from './patterns/Pattern'
import { TowerMetricView } from './patterns/views/TowerMetric'

export type { TowerMetricProps } from './patterns/views/TowerMetric'

/** Period indicator / Telecom. */
export const TowerMetric = createPattern(TowerMetricView)
