import { createPattern } from './patterns/Pattern'
import { AuthorBylineView } from './patterns/views/AuthorByline'

export type { AuthorBylineProps } from './patterns/views/AuthorByline'

/** Signature of the author. */
export const AuthorByline = createPattern(AuthorBylineView)
