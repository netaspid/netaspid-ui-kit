import { createPattern } from './patterns/Pattern'
import { ExpenseValueFieldView } from './patterns/views/ExpenseValueField'

export type { ExpenseValueFieldProps } from './patterns/views/ExpenseValueField'

/** Baseline deviation / Advance reports. */
export const ExpenseValueField = createPattern(ExpenseValueFieldView)
