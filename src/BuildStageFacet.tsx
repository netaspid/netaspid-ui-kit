import { createPattern } from './patterns/Pattern'
import { BuildStageFacetView } from './patterns/views/BuildStageFacet'

export type { BuildStageFacetProps } from './patterns/views/BuildStageFacet'

/** Stage filter / Assembling systems. */
export const BuildStageFacet = createPattern(BuildStageFacetView)
