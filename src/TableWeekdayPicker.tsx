import { createPattern } from './patterns/Pattern'
import { TableWeekdayPickerView } from './patterns/views/TableWeekdayPicker'

export type { TableWeekdayPickerProps } from './patterns/views/TableWeekdayPicker'

/** Recurrence / Restaurant. */
export const TableWeekdayPicker = createPattern(TableWeekdayPickerView)
