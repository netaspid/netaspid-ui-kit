import { createPattern } from './patterns/Pattern'
import { RentalRankView } from './patterns/views/RentalRank'

export type { RentalRankProps } from './patterns/views/RentalRank'

/** Ranking / Rental of equipment. */
export const RentalRank = createPattern(RentalRankView)
