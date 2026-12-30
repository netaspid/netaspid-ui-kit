import { createPattern } from './patterns/Pattern'
import { VenueRoomSelectorView } from './patterns/views/VenueRoomSelector'

export type { VenueRoomSelectorProps } from './patterns/views/VenueRoomSelector'

/** Premises / Tickets and events. */
export const VenueRoomSelector = createPattern(VenueRoomSelectorView)
