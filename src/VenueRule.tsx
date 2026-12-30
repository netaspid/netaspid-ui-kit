import { createPattern } from './patterns/Pattern'
import { VenueRuleView } from './patterns/views/VenueRule'

export type { VenueRuleProps } from './patterns/views/VenueRule'

/** Selection rule / Tickets and events. */
export const VenueRule = createPattern(VenueRuleView)
