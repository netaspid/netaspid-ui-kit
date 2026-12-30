import { createPattern } from './patterns/Pattern'
import { MonthPickerView } from './patterns/views/MonthPicker'

export type { MonthPickerProps } from './patterns/views/MonthPicker'

/** Choice of the month. */
export const MonthPicker = createPattern(MonthPickerView)
