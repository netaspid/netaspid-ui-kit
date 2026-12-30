import { createPattern } from './patterns/Pattern'
import { FleetStageFacetView } from './patterns/views/FleetStageFacet'

export type { FleetStageFacetProps } from './patterns/views/FleetStageFacet'

/** Stage filter / Fleet management. */
export const FleetStageFacet = createPattern(FleetStageFacetView)
