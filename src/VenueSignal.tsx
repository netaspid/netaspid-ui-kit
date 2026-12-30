import { createPattern } from './patterns/Pattern'
import { VenueSignalView } from './patterns/views/VenueSignal'

export type { VenueSignalProps } from './patterns/views/VenueSignal'

/** Analytics dashboard / Tickets and events. */
export const VenueSignal = createPattern(VenueSignalView)
