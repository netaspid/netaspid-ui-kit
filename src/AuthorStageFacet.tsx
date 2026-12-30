import { createPattern } from './patterns/Pattern'
import { AuthorStageFacetView } from './patterns/views/AuthorStageFacet'

export type { AuthorStageFacetProps } from './patterns/views/AuthorStageFacet'

/** Stage filter / Publisher. */
export const AuthorStageFacet = createPattern(AuthorStageFacetView)
