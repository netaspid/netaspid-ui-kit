import { createPattern } from './patterns/Pattern'
import { HotelRankView } from './patterns/views/HotelRank'

export type { HotelRankProps } from './patterns/views/HotelRank'

/** Ranking / Hotels. */
export const HotelRank = createPattern(HotelRankView)
