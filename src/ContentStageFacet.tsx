import { createPattern } from './patterns/Pattern'
import { ContentStageFacetView } from './patterns/views/ContentStageFacet'

export type { ContentStageFacetProps } from './patterns/views/ContentStageFacet'

/** Stage filter / Editorial. */
export const ContentStageFacet = createPattern(ContentStageFacetView)
