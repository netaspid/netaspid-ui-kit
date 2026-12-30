import { createPattern } from './patterns/Pattern'
import { LicenseRankView } from './patterns/views/LicenseRank'

export type { LicenseRankProps } from './patterns/views/LicenseRank'

/** Ranking / Subscriptions and licences. */
export const LicenseRank = createPattern(LicenseRankView)
