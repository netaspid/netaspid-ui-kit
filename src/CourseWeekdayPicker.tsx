import { createPattern } from './patterns/Pattern'
import { CourseWeekdayPickerView } from './patterns/views/CourseWeekdayPicker'

export type { CourseWeekdayPickerProps } from './patterns/views/CourseWeekdayPicker'

/** Recurrence / Online learning. */
export const CourseWeekdayPicker = createPattern(CourseWeekdayPickerView)
