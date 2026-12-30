import { createPattern } from './patterns/Pattern'
import { MentionsView } from './patterns/views/Mentions'

export type { MentionsProps } from './patterns/views/Mentions'

/** Mention. */
export const Mentions = createPattern(MentionsView)
