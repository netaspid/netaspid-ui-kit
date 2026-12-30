import { createPattern } from './patterns/Pattern'
import { SprintChoiceCardsView } from './patterns/views/SprintChoiceCards'

export type { SprintChoiceCardsProps } from './patterns/views/SprintChoiceCards'

/** Regime / Team resources. */
export const SprintChoiceCards = createPattern(SprintChoiceCardsView)
