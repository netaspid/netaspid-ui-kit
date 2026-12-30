import { createPattern } from './patterns/Pattern'
import { ExpenseMentionsView } from './patterns/views/ExpenseMentions'

export type { ExpenseMentionsProps } from './patterns/views/ExpenseMentions'

/** Editing / Advance reports. */
export const ExpenseMentions = createPattern(ExpenseMentionsView)
