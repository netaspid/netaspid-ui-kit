import { createPattern } from './patterns/Pattern'
import { AccountChoiceCardsView } from './patterns/views/AccountChoiceCards'

export type { AccountChoiceCardsProps } from './patterns/views/AccountChoiceCards'

/** Regime / Banking. */
export const AccountChoiceCards = createPattern(AccountChoiceCardsView)
