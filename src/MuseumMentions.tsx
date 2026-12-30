import { createPattern } from './patterns/Pattern'
import { MuseumMentionsView } from './patterns/views/MuseumMentions'

export type { MuseumMentionsProps } from './patterns/views/MuseumMentions'

/** Editing / Museum funds. */
export const MuseumMentions = createPattern(MuseumMentionsView)
