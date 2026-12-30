import { createPattern } from './patterns/Pattern'
import { FulfillMetricView } from './patterns/views/FulfillMetric'

export type { FulfillMetricProps } from './patterns/views/FulfillMetric'

/** Period indicator / Warehouse and equipment. */
export const FulfillMetric = createPattern(FulfillMetricView)
