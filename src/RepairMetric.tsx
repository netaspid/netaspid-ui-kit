import { createPattern } from './patterns/Pattern'
import { RepairMetricView } from './patterns/views/RepairMetric'

export type { RepairMetricProps } from './patterns/views/RepairMetric'

/** Period indicator / Repair of machinery. */
export const RepairMetric = createPattern(RepairMetricView)
