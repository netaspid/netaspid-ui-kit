import { createPattern } from './patterns/Pattern'
import { OfferTimerView } from './patterns/views/OfferTimer'

export type { OfferTimerProps } from './patterns/views/OfferTimer'

/** Time limit for the proposal. */
export const OfferTimer = createPattern(OfferTimerView)
