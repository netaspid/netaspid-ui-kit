import { createPattern } from './patterns/Pattern'
import { CalendarGridView } from './patterns/views/CalendarGrid'

export type { CalendarGridProps } from './patterns/views/CalendarGrid'

/** Calendar grid. */
export const CalendarGrid = createPattern(CalendarGridView)
