import { createPattern } from './patterns/Pattern'
import { PolicyMentionsView } from './patterns/views/PolicyMentions'

export type { PolicyMentionsProps } from './patterns/views/PolicyMentions'

/** Editing / Insurance. */
export const PolicyMentions = createPattern(PolicyMentionsView)
