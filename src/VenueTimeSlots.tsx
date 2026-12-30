import { createPattern } from './patterns/Pattern'
import { VenueTimeSlotsView } from './patterns/views/VenueTimeSlots'

export type { VenueTimeSlotsProps } from './patterns/views/VenueTimeSlots'

/** Slots / Tickets and events. */
export const VenueTimeSlots = createPattern(VenueTimeSlotsView)
