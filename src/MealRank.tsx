import { createPattern } from './patterns/Pattern'
import { MealRankView } from './patterns/views/MealRank'

export type { MealRankProps } from './patterns/views/MealRank'

/** Ranking / Delivery of food. */
export const MealRank = createPattern(MealRankView)
