import { createPattern } from './patterns/Pattern'
import { LocaleMentionsView } from './patterns/views/LocaleMentions'

export type { LocaleMentionsProps } from './patterns/views/LocaleMentions'

/** Editing / Translations. */
export const LocaleMentions = createPattern(LocaleMentionsView)
