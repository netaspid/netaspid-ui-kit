import { createPattern } from './patterns/Pattern'
import { HotelWeekdayPickerView } from './patterns/views/HotelWeekdayPicker'

export type { HotelWeekdayPickerProps } from './patterns/views/HotelWeekdayPicker'

/** Recurrence / Hotels. */
export const HotelWeekdayPicker = createPattern(HotelWeekdayPickerView)
