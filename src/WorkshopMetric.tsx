import { createPattern } from './patterns/Pattern'
import { WorkshopMetricView } from './patterns/views/WorkshopMetric'

export type { WorkshopMetricProps } from './patterns/views/WorkshopMetric'

/** Period indicator / Production. */
export const WorkshopMetric = createPattern(WorkshopMetricView)
