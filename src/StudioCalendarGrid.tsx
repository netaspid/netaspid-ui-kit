import { createPattern } from './patterns/Pattern'
import { StudioCalendarGridView } from './patterns/views/StudioCalendarGrid'

export type { StudioCalendarGridProps } from './patterns/views/StudioCalendarGrid'

/** Calendar / Photo studios. */
export const StudioCalendarGrid = createPattern(StudioCalendarGridView)
