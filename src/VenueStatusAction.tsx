import { createPattern } from './patterns/Pattern'
import { VenueStatusActionView } from './patterns/views/VenueStatusAction'

export type { VenueStatusActionProps } from './patterns/views/VenueStatusAction'

/** Status action / Tickets and events. */
export const VenueStatusAction = createPattern(VenueStatusActionView)
