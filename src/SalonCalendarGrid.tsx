import { createPattern } from './patterns/Pattern'
import { SalonCalendarGridView } from './patterns/views/SalonCalendarGrid'

export type { SalonCalendarGridProps } from './patterns/views/SalonCalendarGrid'

/** Calendar / Salons and services. */
export const SalonCalendarGrid = createPattern(SalonCalendarGridView)
