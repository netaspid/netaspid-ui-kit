import { createPattern } from './patterns/Pattern'
import { ClinicWeekdayPickerView } from './patterns/views/ClinicWeekdayPicker'

export type { ClinicWeekdayPickerProps } from './patterns/views/ClinicWeekdayPicker'

/** Recurrence / Enrollment in the clinic. */
export const ClinicWeekdayPicker = createPattern(ClinicWeekdayPickerView)
