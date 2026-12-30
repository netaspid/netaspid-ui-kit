import { createPattern } from './patterns/Pattern'
import { ExpenseSignalView } from './patterns/views/ExpenseSignal'

export type { ExpenseSignalProps } from './patterns/views/ExpenseSignal'

/** Analytics dashboard / Advance reports. */
export const ExpenseSignal = createPattern(ExpenseSignalView)
