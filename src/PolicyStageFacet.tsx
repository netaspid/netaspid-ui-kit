import { createPattern } from './patterns/Pattern'
import { PolicyStageFacetView } from './patterns/views/PolicyStageFacet'

export type { PolicyStageFacetProps } from './patterns/views/PolicyStageFacet'

/** Stage filter / Insurance. */
export const PolicyStageFacet = createPattern(PolicyStageFacetView)
