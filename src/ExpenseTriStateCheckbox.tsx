import { createPattern } from './patterns/Pattern'
import { ExpenseTriStateCheckboxView } from './patterns/views/ExpenseTriStateCheckbox'

export type { ExpenseTriStateCheckboxProps } from './patterns/views/ExpenseTriStateCheckbox'

/** Review / Advance reports. */
export const ExpenseTriStateCheckbox = createPattern(ExpenseTriStateCheckboxView)
