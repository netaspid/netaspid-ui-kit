import { createPattern } from './patterns/Pattern'
import { MunicipalRankView } from './patterns/views/MunicipalRank'

export type { MunicipalRankProps } from './patterns/views/MunicipalRank'

/** Ranking / Urban services. */
export const MunicipalRank = createPattern(MunicipalRankView)
