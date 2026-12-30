import { createPattern } from './patterns/Pattern'
import { BudgetChoiceCardsView } from './patterns/views/BudgetChoiceCards'

export type { BudgetChoiceCardsProps } from './patterns/views/BudgetChoiceCards'

/** Regime / Budget planning. */
export const BudgetChoiceCards = createPattern(BudgetChoiceCardsView)
