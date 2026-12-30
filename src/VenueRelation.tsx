import { createPattern } from './patterns/Pattern'
import { VenueRelationView } from './patterns/views/VenueRelation'

export type { VenueRelationProps } from './patterns/views/VenueRelation'

/** Related item / Tickets and events. */
export const VenueRelation = createPattern(VenueRelationView)
