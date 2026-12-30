import { createPattern } from './patterns/Pattern'
import { MultiFacetView } from './patterns/views/MultiFacet'

export type { MultiFacetProps } from './patterns/views/MultiFacet'

/** Filter groups. */
export const MultiFacet = createPattern(MultiFacetView)
