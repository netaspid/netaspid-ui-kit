import { createPattern } from './patterns/Pattern'
import { HotelCalendarGridView } from './patterns/views/HotelCalendarGrid'

export type { HotelCalendarGridProps } from './patterns/views/HotelCalendarGrid'

/** Calendar / Hotels. */
export const HotelCalendarGrid = createPattern(HotelCalendarGridView)
