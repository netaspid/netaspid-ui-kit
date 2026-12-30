import { createPattern } from './patterns/Pattern'
import { VenueStageFacetView } from './patterns/views/VenueStageFacet'

export type { VenueStageFacetProps } from './patterns/views/VenueStageFacet'

/** Stage filter / Tickets and events. */
export const VenueStageFacet = createPattern(VenueStageFacetView)
