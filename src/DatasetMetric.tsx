import { createPattern } from './patterns/Pattern'
import { DatasetMetricView } from './patterns/views/DatasetMetric'

export type { DatasetMetricProps } from './patterns/views/DatasetMetric'

/** Period indicator / Data markup. */
export const DatasetMetric = createPattern(DatasetMetricView)
