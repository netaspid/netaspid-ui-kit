import { createPattern } from './patterns/Pattern'
import { GarageWeekdayPickerView } from './patterns/views/GarageWeekdayPicker'

export type { GarageWeekdayPickerProps } from './patterns/views/GarageWeekdayPicker'

/** Recurrence / Autoservice. */
export const GarageWeekdayPicker = createPattern(GarageWeekdayPickerView)
