import { createPattern } from './patterns/Pattern'
import { FundChoiceCardsView } from './patterns/views/FundChoiceCards'

export type { FundChoiceCardsProps } from './patterns/views/FundChoiceCards'

/** Regime / Charity. */
export const FundChoiceCards = createPattern(FundChoiceCardsView)
