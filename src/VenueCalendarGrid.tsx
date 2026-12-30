import { createPattern } from './patterns/Pattern'
import { VenueCalendarGridView } from './patterns/views/VenueCalendarGrid'

export type { VenueCalendarGridProps } from './patterns/views/VenueCalendarGrid'

/** Calendar / Tickets and events. */
export const VenueCalendarGrid = createPattern(VenueCalendarGridView)
