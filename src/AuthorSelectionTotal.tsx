import { createPattern } from './patterns/Pattern'
import { AuthorSelectionTotalView } from './patterns/views/AuthorSelectionTotal'

export type { AuthorSelectionTotalProps } from './patterns/views/AuthorSelectionTotal'

/** Selection total / Publisher. */
export const AuthorSelectionTotal = createPattern(AuthorSelectionTotalView)
