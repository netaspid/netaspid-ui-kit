import { createPattern } from './patterns/Pattern'
import { FieldMetricView } from './patterns/views/FieldMetric'

export type { FieldMetricProps } from './patterns/views/FieldMetric'

/** Period indicator / On-site service. */
export const FieldMetric = createPattern(FieldMetricView)
