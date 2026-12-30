import { createPattern } from './patterns/Pattern'
import { AuthorOwnerView } from './patterns/views/AuthorOwner'

export type { AuthorOwnerProps } from './patterns/views/AuthorOwner'

/** Assignee selection / Publisher. */
export const AuthorOwner = createPattern(AuthorOwnerView)
