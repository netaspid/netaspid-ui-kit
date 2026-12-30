import { createPattern } from './patterns/Pattern'
import { AuthorShareView } from './patterns/views/AuthorShare'

export type { AuthorShareProps } from './patterns/views/AuthorShare'

/** Metric breakdown / Publisher. */
export const AuthorShare = createPattern(AuthorShareView)
