import { createPattern } from './patterns/Pattern'
import { ExpensePersonPickerView } from './patterns/views/ExpensePersonPicker'

export type { ExpensePersonPickerProps } from './patterns/views/ExpensePersonPicker'

/** Expert / Advance reports. */
export const ExpensePersonPicker = createPattern(ExpensePersonPickerView)
