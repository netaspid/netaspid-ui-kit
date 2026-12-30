import { createPattern } from './patterns/Pattern'
import { AuthorRelationView } from './patterns/views/AuthorRelation'

export type { AuthorRelationProps } from './patterns/views/AuthorRelation'

/** Related item / Publisher. */
export const AuthorRelation = createPattern(AuthorRelationView)
