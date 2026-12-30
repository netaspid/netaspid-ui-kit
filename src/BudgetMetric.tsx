import { createPattern } from './patterns/Pattern'
import { BudgetMetricView } from './patterns/views/BudgetMetric'

export type { BudgetMetricProps } from './patterns/views/BudgetMetric'

/** Period indicator / Budget planning. */
export const BudgetMetric = createPattern(BudgetMetricView)
