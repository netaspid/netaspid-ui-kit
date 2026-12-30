import { createPattern } from './patterns/Pattern'
import { MediaChoiceCardsView } from './patterns/views/MediaChoiceCards'

export type { MediaChoiceCardsProps } from './patterns/views/MediaChoiceCards'

/** Regime / Media planning. */
export const MediaChoiceCards = createPattern(MediaChoiceCardsView)
