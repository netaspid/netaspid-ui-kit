import { createPattern } from './patterns/Pattern'
import { LocaleShareView } from './patterns/views/LocaleShare'

export type { LocaleShareProps } from './patterns/views/LocaleShare'

/** Metric breakdown / Translations. */
export const LocaleShare = createPattern(LocaleShareView)
