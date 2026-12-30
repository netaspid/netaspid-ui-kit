import { createPattern } from './patterns/Pattern'
import { VenueThresholdView } from './patterns/views/VenueThreshold'

export type { VenueThresholdProps } from './patterns/views/VenueThreshold'

/** Threshold check / Tickets and events. */
export const VenueThreshold = createPattern(VenueThresholdView)
