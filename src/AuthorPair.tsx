import { createPattern } from './patterns/Pattern'
import { AuthorPairView } from './patterns/views/AuthorPair'

export type { AuthorPairProps } from './patterns/views/AuthorPair'

/** Record comparison / Publisher. */
export const AuthorPair = createPattern(AuthorPairView)
