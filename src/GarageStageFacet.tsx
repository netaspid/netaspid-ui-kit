import { createPattern } from './patterns/Pattern'
import { GarageStageFacetView } from './patterns/views/GarageStageFacet'

export type { GarageStageFacetProps } from './patterns/views/GarageStageFacet'

/** Stage filter / Autoservice. */
export const GarageStageFacet = createPattern(GarageStageFacetView)
