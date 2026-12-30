import { createPattern } from './patterns/Pattern'
import { GrantStageFacetView } from './patterns/views/GrantStageFacet'

export type { GrantStageFacetProps } from './patterns/views/GrantStageFacet'

/** Stage filter / Grants. */
export const GrantStageFacet = createPattern(GrantStageFacetView)
