import { createPattern } from './patterns/Pattern'
import { PrintMetricView } from './patterns/views/PrintMetric'

export type { PrintMetricProps } from './patterns/views/PrintMetric'

/** Period indicator / Printing. */
export const PrintMetric = createPattern(PrintMetricView)
