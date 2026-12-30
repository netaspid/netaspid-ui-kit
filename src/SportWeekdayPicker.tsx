import { createPattern } from './patterns/Pattern'
import { SportWeekdayPickerView } from './patterns/views/SportWeekdayPicker'

export type { SportWeekdayPickerProps } from './patterns/views/SportWeekdayPicker'

/** Recurrence / Sports clubs. */
export const SportWeekdayPicker = createPattern(SportWeekdayPickerView)
