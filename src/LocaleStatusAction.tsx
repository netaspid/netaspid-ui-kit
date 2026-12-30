import { createPattern } from './patterns/Pattern'
import { LocaleStatusActionView } from './patterns/views/LocaleStatusAction'

export type { LocaleStatusActionProps } from './patterns/views/LocaleStatusAction'

/** Status action / Translations. */
export const LocaleStatusAction = createPattern(LocaleStatusActionView)
