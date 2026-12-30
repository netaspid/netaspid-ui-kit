import { createPattern } from './patterns/Pattern'
import { AuthorLookupView } from './patterns/views/AuthorLookup'

export type { AuthorLookupProps } from './patterns/views/AuthorLookup'

/** Item lookup / Publisher. */
export const AuthorLookup = createPattern(AuthorLookupView)
