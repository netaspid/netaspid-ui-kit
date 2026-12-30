import { createPattern } from './patterns/Pattern'
import { CloudChoiceCardsView } from './patterns/views/CloudChoiceCards'

export type { CloudChoiceCardsProps } from './patterns/views/CloudChoiceCards'

/** Regime / Cloud resources. */
export const CloudChoiceCards = createPattern(CloudChoiceCardsView)
