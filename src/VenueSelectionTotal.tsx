import { createPattern } from './patterns/Pattern'
import { VenueSelectionTotalView } from './patterns/views/VenueSelectionTotal'

export type { VenueSelectionTotalProps } from './patterns/views/VenueSelectionTotal'

/** Selection total / Tickets and events. */
export const VenueSelectionTotal = createPattern(VenueSelectionTotalView)
