import { createPattern } from './patterns/Pattern'
import { CargoRankView } from './patterns/views/CargoRank'

export type { CargoRankProps } from './patterns/views/CargoRank'

/** Ranking / Transportation. */
export const CargoRank = createPattern(CargoRankView)
