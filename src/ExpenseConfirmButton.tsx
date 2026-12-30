import { createPattern } from './patterns/Pattern'
import { ExpenseConfirmButtonView } from './patterns/views/ExpenseConfirmButton'

export type { ExpenseConfirmButtonProps } from './patterns/views/ExpenseConfirmButton'

/** Confirmation / Advance reports. */
export const ExpenseConfirmButton = createPattern(ExpenseConfirmButtonView)
