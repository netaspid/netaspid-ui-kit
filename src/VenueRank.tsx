import { createPattern } from './patterns/Pattern'
import { VenueRankView } from './patterns/views/VenueRank'

export type { VenueRankProps } from './patterns/views/VenueRank'

/** Ranking / Tickets and events. */
export const VenueRank = createPattern(VenueRankView)
