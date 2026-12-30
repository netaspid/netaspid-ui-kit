import { createPattern } from './patterns/Pattern'
import { LocaleChecklistView } from './patterns/views/LocaleChecklist'

export type { LocaleChecklistProps } from './patterns/views/LocaleChecklist'

/** Completeness check / Translations. */
export const LocaleChecklist = createPattern(LocaleChecklistView)
