import { createPattern } from './patterns/Pattern'
import { AgroStageFacetView } from './patterns/views/AgroStageFacet'

export type { AgroStageFacetProps } from './patterns/views/AgroStageFacet'

/** Stage filter / Greenhouses. */
export const AgroStageFacet = createPattern(AgroStageFacetView)
