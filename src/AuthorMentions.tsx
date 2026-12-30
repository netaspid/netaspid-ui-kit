import { createPattern } from './patterns/Pattern'
import { AuthorMentionsView } from './patterns/views/AuthorMentions'

export type { AuthorMentionsProps } from './patterns/views/AuthorMentions'

/** Editing / Publisher. */
export const AuthorMentions = createPattern(AuthorMentionsView)
