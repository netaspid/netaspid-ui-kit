import { createPattern } from './patterns/Pattern'
import { StudioWeekdayPickerView } from './patterns/views/StudioWeekdayPicker'

export type { StudioWeekdayPickerProps } from './patterns/views/StudioWeekdayPicker'

/** Recurrence / Photo studios. */
export const StudioWeekdayPicker = createPattern(StudioWeekdayPickerView)
