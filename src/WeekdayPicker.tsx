import { createPattern } from './patterns/Pattern'
import { WeekdayPickerView } from './patterns/views/WeekdayPicker'

export type { WeekdayPickerProps } from './patterns/views/WeekdayPicker'

/** Days of the week. */
export const WeekdayPicker = createPattern(WeekdayPickerView)
