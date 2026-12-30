import { createPattern } from './patterns/Pattern'
import { ReactionBarView } from './patterns/views/ReactionBar'

export type { ReactionBarProps } from './patterns/views/ReactionBar'

/** Reactions. */
export const ReactionBar = createPattern(ReactionBarView)
