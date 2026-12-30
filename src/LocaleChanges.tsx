import { createPattern } from './patterns/Pattern'
import { LocaleChangesView } from './patterns/views/LocaleChanges'

export type { LocaleChangesProps } from './patterns/views/LocaleChanges'

/** Change preview / Translations. */
export const LocaleChanges = createPattern(LocaleChangesView)
