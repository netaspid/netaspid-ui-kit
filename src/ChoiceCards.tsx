import { createPattern } from './patterns/Pattern'
import { ChoiceCardsView } from './patterns/views/ChoiceCards'

export type { ChoiceCardsProps } from './patterns/views/ChoiceCards'

/** Choice cards. */
export const ChoiceCards = createPattern(ChoiceCardsView)
