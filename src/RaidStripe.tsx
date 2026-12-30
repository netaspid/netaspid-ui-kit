import { createPattern } from './patterns/Pattern'
import { RaidStripeView } from './patterns/views/RaidStripe'

export type { RaidStripeProps } from './patterns/views/RaidStripe'

/** Layout of the strip. */
export const RaidStripe = createPattern(RaidStripeView)
