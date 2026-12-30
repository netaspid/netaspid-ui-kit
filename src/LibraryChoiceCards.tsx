import { createPattern } from './patterns/Pattern'
import { LibraryChoiceCardsView } from './patterns/views/LibraryChoiceCards'

export type { LibraryChoiceCardsProps } from './patterns/views/LibraryChoiceCards'

/** Regime / Library. */
export const LibraryChoiceCards = createPattern(LibraryChoiceCardsView)
