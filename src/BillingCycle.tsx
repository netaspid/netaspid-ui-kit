import { createPattern } from './patterns/Pattern'
import { BillingCycleView } from './patterns/views/BillingCycle'

export type { BillingCycleProps } from './patterns/views/BillingCycle'

/** Payment period. */
export const BillingCycle = createPattern(BillingCycleView)
