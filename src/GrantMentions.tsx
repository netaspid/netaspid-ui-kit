import { createPattern } from './patterns/Pattern'
import { GrantMentionsView } from './patterns/views/GrantMentions'

export type { GrantMentionsProps } from './patterns/views/GrantMentions'

/** Editing / Grants. */
export const GrantMentions = createPattern(GrantMentionsView)
