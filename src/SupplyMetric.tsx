import { createPattern } from './patterns/Pattern'
import { SupplyMetricView } from './patterns/views/SupplyMetric'

export type { SupplyMetricProps } from './patterns/views/SupplyMetric'

/** Period indicator / Procurement. */
export const SupplyMetric = createPattern(SupplyMetricView)
