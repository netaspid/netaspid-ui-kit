import { createPattern } from './patterns/Pattern'
import { MoveStageFacetView } from './patterns/views/MoveStageFacet'

export type { MoveStageFacetProps } from './patterns/views/MoveStageFacet'

/** Stage filter / Relocations. */
export const MoveStageFacet = createPattern(MoveStageFacetView)
