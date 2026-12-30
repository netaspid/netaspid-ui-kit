import { createPattern } from './patterns/Pattern'
import { SalonWeekdayPickerView } from './patterns/views/SalonWeekdayPicker'

export type { SalonWeekdayPickerProps } from './patterns/views/SalonWeekdayPicker'

/** Recurrence / Salons and services. */
export const SalonWeekdayPicker = createPattern(SalonWeekdayPickerView)
