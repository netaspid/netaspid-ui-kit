import { createPattern } from './patterns/Pattern'
import { TableMetricView } from './patterns/views/TableMetric'

export type { TableMetricProps } from './patterns/views/TableMetric'

/** Period indicator / Restaurant. */
export const TableMetric = createPattern(TableMetricView)
