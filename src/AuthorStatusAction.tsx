import { createPattern } from './patterns/Pattern'
import { AuthorStatusActionView } from './patterns/views/AuthorStatusAction'

export type { AuthorStatusActionProps } from './patterns/views/AuthorStatusAction'

/** Status action / Publisher. */
export const AuthorStatusAction = createPattern(AuthorStatusActionView)
