import { createPattern } from './patterns/Pattern'
import { DataCalendarView } from './patterns/views/DataCalendar'

export type { DataCalendarProps } from './patterns/views/DataCalendar'

/** Calendar records. */
export const DataCalendar = createPattern(DataCalendarView)
