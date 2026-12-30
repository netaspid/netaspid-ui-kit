import { createPattern } from './patterns/Pattern'
import { LocaleThresholdView } from './patterns/views/LocaleThreshold'

export type { LocaleThresholdProps } from './patterns/views/LocaleThreshold'

/** Threshold check / Translations. */
export const LocaleThreshold = createPattern(LocaleThresholdView)
