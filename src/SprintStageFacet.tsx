import { createPattern } from './patterns/Pattern'
import { SprintStageFacetView } from './patterns/views/SprintStageFacet'

export type { SprintStageFacetProps } from './patterns/views/SprintStageFacet'

/** Stage filter / Team resources. */
export const SprintStageFacet = createPattern(SprintStageFacetView)
