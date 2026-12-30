import { createPattern } from './patterns/Pattern'
import { RentalChoiceCardsView } from './patterns/views/RentalChoiceCards'

export type { RentalChoiceCardsProps } from './patterns/views/RentalChoiceCards'

/** Regime / Rental of equipment. */
export const RentalChoiceCards = createPattern(RentalChoiceCardsView)
