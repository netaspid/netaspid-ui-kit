import { createPattern } from './patterns/Pattern'
import { VenueShareView } from './patterns/views/VenueShare'

export type { VenueShareProps } from './patterns/views/VenueShare'

/** Metric breakdown / Tickets and events. */
export const VenueShare = createPattern(VenueShareView)
