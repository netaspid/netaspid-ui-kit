import { createPattern } from './patterns/Pattern'
import { MuseumRankView } from './patterns/views/MuseumRank'

export type { MuseumRankProps } from './patterns/views/MuseumRank'

/** Ranking / Museum funds. */
export const MuseumRank = createPattern(MuseumRankView)
