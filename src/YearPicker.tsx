import { createPattern } from './patterns/Pattern'
import { YearPickerView } from './patterns/views/YearPicker'

export type { YearPickerProps } from './patterns/views/YearPicker'

/** Year of report. */
export const YearPicker = createPattern(YearPickerView)
