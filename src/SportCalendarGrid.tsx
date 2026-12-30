import { createPattern } from './patterns/Pattern'
import { SportCalendarGridView } from './patterns/views/SportCalendarGrid'

export type { SportCalendarGridProps } from './patterns/views/SportCalendarGrid'

/** Calendar / Sports clubs. */
export const SportCalendarGrid = createPattern(SportCalendarGridView)
