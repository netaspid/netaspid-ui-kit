import { createPattern } from './patterns/Pattern'
import { ExpenseMetricView } from './patterns/views/ExpenseMetric'

export type { ExpenseMetricProps } from './patterns/views/ExpenseMetric'

/** Period indicator / Advance reports. */
export const ExpenseMetric = createPattern(ExpenseMetricView)
