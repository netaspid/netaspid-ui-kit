import { createPattern } from './patterns/Pattern'
import { BudgetReportView } from './patterns/views/BudgetReport'

export type { BudgetReportProps } from './patterns/views/BudgetReport'

/** Export report / Budget planning. */
export const BudgetReport = createPattern(BudgetReportView)
