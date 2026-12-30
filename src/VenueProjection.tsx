import { createPattern } from './patterns/Pattern'
import { VenueProjectionView } from './patterns/views/VenueProjection'

export type { VenueProjectionProps } from './patterns/views/VenueProjection'

/** Period forecast / Tickets and events. */
export const VenueProjection = createPattern(VenueProjectionView)
