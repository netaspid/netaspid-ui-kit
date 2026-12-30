import { createPattern } from './patterns/Pattern'
import { AuthorRuleView } from './patterns/views/AuthorRule'

export type { AuthorRuleProps } from './patterns/views/AuthorRule'

/** Selection rule / Publisher. */
export const AuthorRule = createPattern(AuthorRuleView)
