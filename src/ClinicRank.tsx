import { createPattern } from './patterns/Pattern'
import { ClinicRankView } from './patterns/views/ClinicRank'

export type { ClinicRankProps } from './patterns/views/ClinicRank'

/** Ranking / Enrollment in the clinic. */
export const ClinicRank = createPattern(ClinicRankView)
