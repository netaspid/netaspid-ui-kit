import { createPattern } from './patterns/Pattern'
import { TimezonePickerView } from './patterns/views/TimezonePicker'

export type { TimezonePickerProps } from './patterns/views/TimezonePicker'

/** Time zone. */
export const TimezonePicker = createPattern(TimezonePickerView)
