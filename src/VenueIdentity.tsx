import { createPattern } from './patterns/Pattern'
import { VenueIdentityView } from './patterns/views/VenueIdentity'

export type { VenueIdentityProps } from './patterns/views/VenueIdentity'

/** Item details / Tickets and events. */
export const VenueIdentity = createPattern(VenueIdentityView)
