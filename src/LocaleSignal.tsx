import { createPattern } from './patterns/Pattern'
import { LocaleSignalView } from './patterns/views/LocaleSignal'

export type { LocaleSignalProps } from './patterns/views/LocaleSignal'

/** Analytics dashboard / Translations. */
export const LocaleSignal = createPattern(LocaleSignalView)
