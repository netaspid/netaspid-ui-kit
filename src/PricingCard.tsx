import { createPattern } from './patterns/Pattern'
import { PricingCardView } from './patterns/views/PricingCard'

export type { PricingCardProps } from './patterns/views/PricingCard'

/** Tariff plan. */
export const PricingCard = createPattern(PricingCardView)
