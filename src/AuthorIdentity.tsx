import { createPattern } from './patterns/Pattern'
import { AuthorIdentityView } from './patterns/views/AuthorIdentity'

export type { AuthorIdentityProps } from './patterns/views/AuthorIdentity'

/** Item details / Publisher. */
export const AuthorIdentity = createPattern(AuthorIdentityView)
