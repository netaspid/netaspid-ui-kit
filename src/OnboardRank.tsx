import { createPattern } from './patterns/Pattern'
import { OnboardRankView } from './patterns/views/OnboardRank'

export type { OnboardRankProps } from './patterns/views/OnboardRank'

/** Ranking / Staff adaptation. */
export const OnboardRank = createPattern(OnboardRankView)
