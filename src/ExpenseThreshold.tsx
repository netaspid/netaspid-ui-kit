import { createPattern } from './patterns/Pattern'
import { ExpenseThresholdView } from './patterns/views/ExpenseThreshold'

export type { ExpenseThresholdProps } from './patterns/views/ExpenseThreshold'

/** Threshold check / Advance reports. */
export const ExpenseThreshold = createPattern(ExpenseThresholdView)
