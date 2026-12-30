import { createPattern } from './patterns/Pattern'
import { LocaleSelectionTotalView } from './patterns/views/LocaleSelectionTotal'

export type { LocaleSelectionTotalProps } from './patterns/views/LocaleSelectionTotal'

/** Selection total / Translations. */
export const LocaleSelectionTotal = createPattern(LocaleSelectionTotalView)
