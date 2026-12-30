import { createPattern } from './patterns/Pattern'
import { VenueStageMapView } from './patterns/views/VenueStageMap'

export type { VenueStageMapProps } from './patterns/views/VenueStageMap'

/** Transition matrix / Tickets and events. */
export const VenueStageMap = createPattern(VenueStageMapView)
