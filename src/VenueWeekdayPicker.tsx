import { createPattern } from './patterns/Pattern'
import { VenueWeekdayPickerView } from './patterns/views/VenueWeekdayPicker'

export type { VenueWeekdayPickerProps } from './patterns/views/VenueWeekdayPicker'

/** Recurrence / Tickets and events. */
export const VenueWeekdayPicker = createPattern(VenueWeekdayPickerView)
