import { createPattern } from './patterns/Pattern'
import { BurnRateView } from './patterns/views/BurnRate'

export type { BurnRateProps } from './patterns/views/BurnRate'

/** Budget expenditure speed. */
export const BurnRate = createPattern(BurnRateView)
