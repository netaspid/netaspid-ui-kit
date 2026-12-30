import { createPattern } from './patterns/Pattern'
import { SupplyChoiceCardsView } from './patterns/views/SupplyChoiceCards'

export type { SupplyChoiceCardsProps } from './patterns/views/SupplyChoiceCards'

/** Regime / Procurement. */
export const SupplyChoiceCards = createPattern(SupplyChoiceCardsView)
