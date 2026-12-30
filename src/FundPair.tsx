import { createPattern } from './patterns/Pattern'
import { FundPairView } from './patterns/views/FundPair'

export type { FundPairProps } from './patterns/views/FundPair'

/** Record comparison / Charity. */
export const FundPair = createPattern(FundPairView)
