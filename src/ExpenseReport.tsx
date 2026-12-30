import { createPattern } from './patterns/Pattern'
import { ExpenseReportView } from './patterns/views/ExpenseReport'

export type { ExpenseReportProps } from './patterns/views/ExpenseReport'

/** Export report / Advance reports. */
export const ExpenseReport = createPattern(ExpenseReportView)
