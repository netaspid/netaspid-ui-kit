import { createPattern } from './patterns/Pattern'
import { AuthorChangesView } from './patterns/views/AuthorChanges'

export type { AuthorChangesProps } from './patterns/views/AuthorChanges'

/** Change preview / Publisher. */
export const AuthorChanges = createPattern(AuthorChangesView)
