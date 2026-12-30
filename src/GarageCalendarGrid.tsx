import { createPattern } from './patterns/Pattern'
import { GarageCalendarGridView } from './patterns/views/GarageCalendarGrid'

export type { GarageCalendarGridProps } from './patterns/views/GarageCalendarGrid'

/** Calendar / Autoservice. */
export const GarageCalendarGrid = createPattern(GarageCalendarGridView)
