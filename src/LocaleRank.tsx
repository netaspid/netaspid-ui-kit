import { createPattern } from './patterns/Pattern'
import { LocaleRankView } from './patterns/views/LocaleRank'

export type { LocaleRankProps } from './patterns/views/LocaleRank'

/** Ranking / Translations. */
export const LocaleRank = createPattern(LocaleRankView)
