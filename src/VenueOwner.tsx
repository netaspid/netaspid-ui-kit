import { createPattern } from './patterns/Pattern'
import { VenueOwnerView } from './patterns/views/VenueOwner'

export type { VenueOwnerProps } from './patterns/views/VenueOwner'

/** Assignee selection / Tickets and events. */
export const VenueOwner = createPattern(VenueOwnerView)
