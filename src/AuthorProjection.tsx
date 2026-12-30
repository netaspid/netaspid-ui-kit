import { createPattern } from './patterns/Pattern'
import { AuthorProjectionView } from './patterns/views/AuthorProjection'

export type { AuthorProjectionProps } from './patterns/views/AuthorProjection'

/** Period forecast / Publisher. */
export const AuthorProjection = createPattern(AuthorProjectionView)
